import { createHash, randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, appendFileSync, unlinkSync, writeFileSync, renameSync } from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bodyOf, formatImages, markdownLines, navigation, withNavigation } from './note-layout.mjs';
import { syncNotion } from './notion-sync.mjs';

const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const text = bytes => decoder.decode(bytes);
const bytes = value => Buffer.from(value);
const marker = id => '<!-- devtrack-draft-id: '+id+' -->';
const markerPattern = /^<!-- devtrack-draft-id: ([^\r\n]+) -->\r?$/gm;
const imagePattern = /(!\[(?:\\.|[^\\\]\r\n])*\]\()(assets\/drafts\/[A-Za-z0-9][A-Za-z0-9._-]*)(\))/g;

class SnapshotChanged extends Error {}

function check(ok, message) {
  if (!ok) throw new Error(message);
}

function git(args, input, quiet = false) {
  const result = spawnSync('git', args, { input, maxBuffer: 64 * 1024 * 1024 });
  if (result.error) throw result.error;
  if (result.status === 0) return result.stdout;
  if (quiet) return null;
  throw new Error('git '+args[0]+' 실패\n'+result.stderr.toString().trim());
}

function instructionMap() {
  const rules = text(readFileSync('.codex/instructions/local-drafts.md'));
  const rows = [...rules.matchAll(/^\|[^|\r\n]+\|\s*\x60([A-Za-z0-9-]+(?:\/[A-Za-z0-9-]+)?)\x60\s*\|\s*\x60([^|\x60]+)\x60\s*\|/gm)];
  const map = new Map(rows.map(([, category, target]) => [category, target]));
  check(map.size > 0 && map.size === rows.length && [...map].every(([key, value]) => value === key+'/notes.md'),
    '.codex/instructions/local-drafts.md 카테고리 대응표를 확인하세요.');
  return map;
}

function localFile(path) {
  let current = resolve(path);
  while (!existsSync(current)) current = dirname(current);
  const fromRoot = relative(realpathSync('.'), realpathSync(current));
  check(!isAbsolute(fromRoot) && fromRoot !== '..' && !fromRoot.startsWith('..'+sep),
    '저장소 밖 경로: '+path);
  if (!existsSync(path)) return null;
  check(lstatSync(path).isFile(), '일반 파일이 아닌 경로: '+path);
  return readFileSync(path);
}

function equal(a, b) {
  return a === null || b === null ? a === b : a.equals(b);
}

function location(path, source, offset) {
  let line = 1;
  for (const byte of source.subarray(0, offset)) if (byte === 10) line++;
  return path+':'+line;
}

function difference(path, actual, expected) {
  let offset = 0;
  while (offset < actual.length && offset < expected.length && actual[offset] === expected[offset]) offset++;
  return location(path, actual, offset);
}

function plainTitle(content, images) {
  const line = content.split(/\r\n|\n|\r/).find(value => value.trim() && !/^\s*!\[/.test(value));
  return line?.trim().replace(/^#{1,6}\s+/, '').slice(0, 100) ||
    (images.size ? '이미지 메모' : '기술 메모');
}

export function renderDraft(draft, notePath, attachments = new Map()) {
  const pieces = draft.content.split(/(\r\n|\n|\r)/);
  const lines = pieces.filter((_, i) => i % 2 === 0);
  const { protectedLines, isProse } = markdownLines(lines);
  const images = new Set();
  for (const [i, source] of lines.entries()) {
    if (protectedLines.has(i)) continue;
    let rendered = source.replace(imagePattern, (match, start, asset, end, offset) => {
      const backticks = source.slice(0, offset).match(/\x60+/g) ?? [];
      if (backticks.reduce((current, run) => current === run.length ? 0 : current || run.length, 0)) return match;
      images.add(asset);
      return start+posix.relative(posix.dirname(notePath), asset)+end;
    });
    if (isProse(i) && isProse(i + 1) && !/\\$/.test(source)) {
      rendered += ' '.repeat(Math.max(0, 2 - source.match(/ *$/)[0].length));
    }
    pieces[i * 2] = rendered;
  }
  const title = draft.title.trim() ? draft.title : plainTitle(draft.content, images);
  const escaped = title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const body = formatImages(notePath,pieces,protectedLines,asset => {
    if (!images.has(asset)) return;
    if (!attachments.has(asset)) attachments.set(asset,localFile(asset));
    return attachments.get(asset);
  });
  return { images, block: bytes(marker(draft.id)+'\n<details>\n<summary><strong>'+escaped+
    '</strong></summary>\n\n'+body+'\n\n</details>\n\n---\n') };
}

export function appendBlocks(before, blocks) {
  const parts = [before];
  for (const block of blocks) {
    const previous = parts.at(-1);
    if (previous.length && !/(?:\n\n|\n---\n|<\/details>\n)$/.test(text(previous))) {
      parts.push(bytes(previous.at(-1)===10?'\n':'\n\n'));
    }
    parts.push(block);
  }
  return Buffer.concat(parts);
}

export function readBatch() {
  const map = instructionMap();
  const snapshot = localFile('drafts.json');
  check(snapshot, 'drafts.json이 없습니다.');
  const drafts = JSON.parse(text(snapshot).replace(/^\uFEFF/, ''));
  check(Array.isArray(drafts) && drafts.length, 'drafts.json에 비어 있지 않은 배열이 필요합니다.');
  const ids = new Set(), fingerprints = new Map(), groups = new Map(), images = new Map();
  for (const [i, draft] of drafts.entries()) {
    const at = 'drafts.json 항목 '+(i+1);
    check(draft && typeof draft.id === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(draft.id) && !draft.id.includes('--'), at+': 잘못된 ID');
    check(!ids.has(draft.id), at+': 중복 ID '+draft.id);
    ids.add(draft.id);
    const target = map.get(draft.category);
    check(target, at+': 알 수 없는 카테고리 '+draft.category);
    check(typeof draft.title === 'string' && !/[\r\n]/.test(draft.title) && typeof draft.content === 'string' &&
      (draft.title.trim() || draft.content.trim()) && typeof draft.createdAt === 'string' &&
      Number.isFinite(Date.parse(draft.createdAt)), at+': 제목·본문·작성 시각을 확인하세요. ID '+draft.id);
    fingerprints.set(draft.id, sha256(JSON.stringify([draft.category,draft.title,draft.content,draft.createdAt])));
    const rendered = renderDraft(draft, target, images);
    for (const path of rendered.images) {
      const image = images.get(path) ?? localFile(path);
      check(image?.length, at+': 첨부 이미지가 없습니다. '+path);
      images.set(path, image);
    }
    if (!groups.has(target)) groups.set(target, []);
    groups.get(target).push({ id:draft.id, ...rendered });
  }
  return { map, drafts, snapshot, digest:sha256(snapshot), ids, fingerprints, groups, images };
}

function baseFile(revision, path) {
  return git(['show', revision+':'+path], undefined, true);
}

function newNoteHeader(note) {
  const category = posix.basename(posix.dirname(note));
  return bytes('# '+category.split('-').map(s => s.charAt(0).toUpperCase()+s.slice(1)).join(' ')+'\n');
}

function appendNote(path, before, blocks, pages) {
  const original = text(before ?? newNoteHeader(path));
  const body = bodyOf(original);
  if (body!==original) check(withNavigation(path,body,pages)===original,
    path+': 내비게이션이 다릅니다. layout으로 확인하세요.');
  if (!blocks.length) return before;
  const appended = text(appendBlocks(bytes(body),blocks));
  const result = withNavigation(path,appended,pages);
  check(bodyOf(result)===appended, path+': 기존 본문 또는 추가 토글 불일치');
  return bytes(result);
}

function planBatch(batch, head) {
  const pages = navigation();
  const locations = new Map();
  for (const path of batch.map.values()) {
    const source = localFile(path);
    if (!source) continue;
    for (const match of text(source).matchAll(markerPattern)) {
      if (!batch.ids.has(match[1])) continue;
      if (!locations.has(match[1])) locations.set(match[1], []);
      locations.get(match[1]).push({ path, offset:Buffer.byteLength(text(source).slice(0,match.index)) });
    }
  }
  const plan = new Map();
  let present = 0;
  for (const [path, entries] of batch.groups) {
    const before = localFile(path);
    const committed = baseFile(head, path);
    const pending = [], uncommitted = [];
    let last = -1, waiting = false;
    for (const { id, block } of entries) {
      const located = locations.get(id) ?? [];
      check(located.length < 2 && (!located.length || located[0].path === path),
        (located.map(x => location(x.path, localFile(x.path), x.offset)).join(', ') || path)+': 중복 또는 다른 카테고리의 ID '+id);
      if (located.length) {
        const { offset } = located[0];
        check(!waiting && offset > last, location(path, before, offset)+': 초안 순서 불일치 '+id);
        check(before.subarray(offset,offset+block.length).equals(block),
          difference(path, before, Buffer.concat([before.subarray(0,offset),block]))+': 기존 토글과 초안이 다릅니다. ID '+id);
        present++;
        last = offset;
      } else {
        waiting = true;
        pending.push(block);
      }
      const oldOffset = committed?.indexOf(bytes(marker(id))) ?? -1;
      if (oldOffset === -1) uncommitted.push(block);
      else check(committed.subarray(oldOffset,oldOffset+block.length).equals(block),
        location(path,committed,oldOffset)+': 커밋된 토글과 초안이 다릅니다. ID '+id);
    }
    const after = appendNote(path, before, pending, pages);
    const staged = appendNote(path, committed, uncommitted, pages);
    plan.set(path, { before, after, committed, staged, kind:'note' });
    if (!committed) {
      const root = path.split('/')[0], readme = root+'/README.md';
      const rel = posix.relative(root,path);
      const link = bytes('- [기술 노트]('+rel+')\n');
      let entry = plan.get(readme);
      if (!entry) {
        const current = localFile(readme), old = baseFile(head,readme);
        const heading = bytes('# '+root+'\n');
        entry = { before:current, after:current??heading, committed:old, staged:old??heading,kind:'readme' };
        plan.set(readme,entry);
      }
      const linksNote = source => source.includes(bytes(']('+rel+')')) || source.includes(bytes('](./'+rel+')'));
      if (!linksNote(entry.after)) entry.after = appendBlocks(entry.after,[link]);
      if (!linksNote(entry.staged)) entry.staged = appendBlocks(entry.staged,[link]);
    }
  }
  for (const [path, before] of batch.images) {
    const committed = baseFile(head, path);
    check(!committed || before.equals(committed), path+': 이미 추적 중인 첨부의 바이트가 다릅니다.');
    plan.set(path,{before,after:before,committed,staged:before,kind:'image'});
  }
  return { plan, present };
}

function verify(plan, current = key => localFile(key)) {
  for (const [path, item] of plan) {
    const actual = current(path);
    const expected = item.after;
    check(actual, path+': 파일 누락');
    const content = data => item.kind==='note' ? bytes(bodyOf(text(data))) : data;
    if (item.before && !content(actual).subarray(0,content(item.before).length).equals(content(item.before))) {
      throw new Error(difference(path,content(actual),content(item.before))+': 처리 전 바이트가 훼손됐습니다.');
    }
    check(actual.equals(expected), difference(path,actual,expected)+': 반영 바이트 불일치');
  }
}

function requireSnapshot(batch) {
  if (!equal(localFile('drafts.json'),batch.snapshot)) throw new SnapshotChanged('drafts.json이 변경됐습니다.');
}

function replaceNote(path, before, after) {
  const tmp = path+'.'+randomUUID()+'.tmp';
  try {
    writeFileSync(tmp,after,{flag:'wx'});
    check(equal(localFile(tmp),after), path+': 임시 파일 검증 실패');
    check(equal(localFile(path),before), path+': 저장 직전 원본이 변경됐습니다.');
    renameSync(tmp,path);
  } finally {
    if (existsSync(tmp)) unlinkSync(tmp);
  }
}

function layout(write) {
  const pages = navigation();
  const changes = [];
  for (const path of pages.keys()) {
    const before = localFile(path);
    check(before,path+': 목차 대상 문서 누락');
    const body = bodyOf(text(before));
    const after = bytes(withNavigation(path,body,pages));
    check(bodyOf(text(after))===body,path+': 내비게이션 외 변경');
    if (!equal(before,after)) changes.push({path,before,after});
  }
  console.log('목차 '+pages.size+'개 · 내비게이션 갱신 대상 '+changes.length+'개');
  if (!write && changes.length) throw new Error(changes.map(x=>x.path).join('\n'));
  for (const {path,before,after} of changes) {
    replaceNote(path,before,after);
    check(equal(localFile(path),after),path+': 저장 결과 불일치');
  }
}

function apply(batch, plan) {
  requireSnapshot(batch);
  for (const [path, item] of plan) check(equal(localFile(path),item.before), path+': 계획 이후 변경됐습니다.');
  for (const [path, item] of plan) {
    if (equal(item.before,item.after)) continue;
    check(equal(localFile(path),item.before), path+': 반영 중 다른 작업이 파일을 변경했습니다.');
    mkdirSync(dirname(path),{recursive:true});
    if (item.kind==='note' && item.before) replaceNote(path,item.before,item.after);
    else appendFileSync(path,item.after.subarray(item.before?.length??0),{flag:item.before?'a':'ax'});
  }
  verify(plan);
}

function showPlan(batch, plan, present) {
  console.log('초안 '+batch.ids.size+'건 · 기존 반영 '+present+'건 · 첨부 '+batch.images.size+'개');
  for (const [path, item] of plan) {
    if (item.kind==='note') console.log(path+' · '+batch.groups.get(path).length+'건 · '+(item.before?'기존 파일':'새 문서'));
    else if (item.kind==='readme') console.log(path+' · 새 문서 링크');
    else console.log(path+' · 첨부 · '+sha256(item.before));
  }
  const status = text(git(['status','--short','--untracked-files=normal'])).trim();
  if (status) console.log('작업 트리\n'+status);
}

function upstream() {
  const branch = text(git(['branch','--show-current'])).trim();
  check(branch, '브랜치에서 실행하세요.');
  const remote = text(git(['config','--get','branch.'+branch+'.remote'])).trim();
  const ref = text(git(['config','--get','branch.'+branch+'.merge'])).trim();
  check(remote && remote!=='.' && ref.startsWith('refs/heads/'), '현재 브랜치의 원격 추적 브랜치를 지정하세요.');
  return {remote,ref};
}

function remoteHead({remote,ref}) {
  return text(git(['ls-remote','--exit-code',remote,ref])).trim().split(/\s+/)[0];
}

function stagedPaths(from = 'HEAD', to = null) {
  return text(git(['diff','--name-only','-z',...(to?[from,to]:['--cached',from])])).split('\0').filter(Boolean).sort();
}

async function publish(batch, plan, head, remote) {
  const additions = [...plan].filter(([, item]) => !equal(item.committed,item.staged));
  const expected = additions.map(([path])=>path).sort();
  let commit = head;
  if (additions.length) {
    check(remoteHead(remote)===head, '원격 브랜치와 로컬 HEAD가 다릅니다. 이번 반영분만 푸시할 수 있는 상태를 확인하세요.');
    check(stagedPaths().length===0, '이미 스테이징된 변경이 있습니다. 현재 스테이징을 보존하기 위해 중단합니다.');
    apply(batch,plan);
    requireSnapshot(batch);
    check(text(git(['rev-parse','HEAD'])).trim()===head && stagedPaths().length===0, '반영 중 HEAD 또는 스테이징이 변경됐습니다.');
    const staged = new Map();
    try {
      for (const [path, item] of additions) {
        const blob = text(git(['hash-object','-w','--stdin'],item.staged)).trim();
        const mode = text(git(['ls-tree',head,'--',path])).match(/^(100[67]\d{2}) /)?.[1] ?? '100644';
        git(['update-index','--add','--cacheinfo',mode+','+blob+','+path]);
        staged.set(path,item.staged);
      }
      check(JSON.stringify(stagedPaths())===JSON.stringify(expected), '스테이징 파일 범위가 다릅니다.');
      for (const [path, item] of additions) check(equal(baseFile('',path),item.staged), path+': 스테이징 바이트 불일치');
      verify(plan);
      requireSnapshot(batch);
      git(['commit','-m','Append '+batch.ids.size+' DevTrack draft notes','-m','DevTrack-Drafts-SHA256: '+batch.digest]);
    } catch (error) {
      if (text(git(['rev-parse','HEAD'])).trim()===head) {
        const ours = [...staged].filter(([path,content])=>equal(baseFile('',path),content)).map(([path])=>path);
        if (ours.length) git(['reset','-q',head,'--',...ours]);
      }
      throw error;
    }
    commit = text(git(['rev-parse','HEAD'])).trim();
    check(JSON.stringify(stagedPaths(head,commit))===JSON.stringify(expected), '커밋 파일 범위가 다릅니다.');
  } else {
    verify(plan);
    check(text(git(['show','-s','--format=%B',head])).split(/\r?\n/).includes('DevTrack-Drafts-SHA256: '+batch.digest),
      '이 스냅샷으로 만든 반영 커밋을 확인할 수 없습니다. 기존 커밋은 verify로 검증하세요.');
    const published = remoteHead(remote);
    check(published===head || published===text(git(['rev-parse',head+'^'])).trim(),
      '반영 커밋 외에 다른 커밋도 함께 푸시될 수 있어 중단합니다.');
  }
  for (const [path,item] of plan) check(equal(baseFile(commit,path),item.staged), path+': 커밋 바이트 불일치');
  verify(plan);
  git(['push',remote.remote,commit+':'+remote.ref]);
  check(remoteHead(remote)===commit, '푸시 후 원격 커밋이 일치하지 않습니다.');
  verify(plan);
  await syncNotion(batch.drafts, batch.images);
  requireSnapshot(batch);
  unlinkSync('drafts.json');
  console.log('원격 반영 확인 · '+commit+' · drafts.json 삭제');
}

async function main() {
  const [mode='plan',...rest] = process.argv.slice(2);
  const base = mode==='verify' && rest.length===2 && rest[0]==='--base' ? rest[1] : null;
  const nav = mode==='layout' && (!rest.length || (rest.length===1 && rest[0]==='--write'));
  check(nav || (['plan','apply','verify','publish'].includes(mode) && (!rest.length || base)),
    '사용법: node scripts/local-drafts.mjs plan|apply|verify [--base <커밋>]|publish|layout [--write]');
  const root = text(git(['rev-parse','--show-toplevel'])).trim();
  process.chdir(root);
  if (nav) return layout(rest.length===1);
  let previous = null;
  for (;;) {
    const head = text(git(['rev-parse','HEAD'])).trim();
    const batch = readBatch();
    if (previous) for (const [id,hash] of previous.fingerprints) {
      check(batch.fingerprints.get(id)===hash, '반영 중 초안이 삭제되거나 변경됐습니다. ID '+id);
    }
    const baseline = base ? text(git(['rev-parse','--verify','--end-of-options',base+'^{commit}'])).trim() : head;
    const { plan, present } = planBatch(batch, baseline);
    showPlan(batch,plan,present);
    try {
      if (mode==='apply') {
        apply(batch,plan);
        requireSnapshot(batch);
      }
      if (mode==='verify') {
        verify(plan);
        check(present===batch.ids.size, '아직 반영되지 않은 초안이 있습니다.');
        if (base) for (const [path, item] of plan) {
          check(item.after.equals(item.staged), difference(path,item.after,item.staged)+': 기준 커밋 이후 초안 외 변경이 있습니다.');
        }
      }
      if (mode==='publish') await publish(batch,plan,head,upstream());
      if (mode!=='plan') console.log('검증 완료 · '+batch.ids.size+'건 · SHA-256 '+batch.digest);
      return;
    } catch (error) {
      if (!(error instanceof SnapshotChanged)) throw error;
      console.log('초안 스냅샷이 변경되어 새 항목을 다시 확인합니다.');
      previous = batch;
    }
  }
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try { await main(); }
  catch (error) { console.error(error.message); process.exitCode=1; }
}
