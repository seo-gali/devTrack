import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { posix, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

// 페이지 대응표, 반영 기록, 토큰(.env)은 로컬에만 둔다.
const pagesPath = '.notion/pages.json';
const ledgerPath = '.notion/sync.json';
const autoPath = '.notion/auto.json';
const statusPath = '.notion/status.json';
const lockPath = '.notion/sync.lock';
const api = 'https://api.notion.com/v1/';
const imageTypes = { png:'image/png', jpg:'image/jpeg', jpeg:'image/jpeg', gif:'image/gif', webp:'image/webp', svg:'image/svg+xml', tif:'image/tiff', tiff:'image/tiff', heic:'image/heic', ico:'image/vnd.microsoft.icon' };
const singlePartLimit = 20 * 1024 * 1024;
const languages = new Set(['bash','c','c++','c#','css','dart','diff','docker','elixir','erlang','go','graphql','haskell','html','java','javascript','json','kotlin','latex','lua','makefile','markdown','mermaid','nix','perl','php','plain text','powershell','python','r','ruby','rust','sass','scala','scss','shell','sql','swift','typescript','xml','yaml']);
const languageAliases = { js:'javascript', jsx:'javascript', ts:'typescript', tsx:'typescript', py:'python', sh:'shell', zsh:'shell', console:'shell', ps1:'powershell', yml:'yaml', md:'markdown', dockerfile:'docker', cs:'c#', csharp:'c#', cpp:'c++', rs:'rust', rb:'ruby', kt:'kotlin', golang:'go' };

const imageOnly = /^\s*!\[/;
const listItem = /^(\s*)([-*+]|\d{1,9}[.)])\s+(.*)$/;
const tableRule = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;

function check(ok, message) {
  if (!ok) throw new Error(message);
}

function readToken() {
  const saved = existsSync('.env') ? parseEnv(readFileSync('.env', 'utf8').replace(/^\uFEFF/, '')).NOTION_TOKEN : '';
  return (saved || process.env.NOTION_TOKEN || '').trim();
}

function linkUrl(value) {
  try {
    const url = new URL(value);
    return /^(?:https?|mailto):$/.test(url.protocol) && value.length <= 2000 ? value : null;
  } catch { return null; }
}

function inline(source, style = {}, link = null) {
  const items = [];
  const push = (content, extra = {}) => {
    if (!content) return;
    const annotations = { ...style, ...extra };
    const last = items.at(-1);
    if (last && last.link === link && JSON.stringify(last.annotations) === JSON.stringify(annotations)) last.content += content;
    else items.push({ content, annotations, link });
  };
  const token = /\\([\\`*_~\[\]()#+\-.!|<>{}$])|(`+)([\s\S]*?[^`])\2(?!`)|\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*|~~(?=\S)([\s\S]+?)(?<=\S)~~|(?<![\w*])\*(?=[^\s*])([^*\n]+?)(?<=\S)\*(?!\*)|\[((?:\\.|[^\[\]\\])+)\]\((\S+?)(?:\s+"[^"]*")?\)|<(https?:\/\/[^\s>]+)>|(https?:\/\/[^\s<>"「」]+)|(?<![\w@.\/:-])((?:[a-z0-9-]+\.)+(?:com|org|net|io|dev|app|ai|kr|me|co|xyz|gg)(?:\/[^\s<>"「」]*)?)(?![\w.-])|<br\s*\/?>/gi;
  let end = 0;
  for (const match of source.matchAll(token)) {
    push(source.slice(end, match.index));
    end = match.index + match[0].length;
    const [all, escaped, , code, bold, strike, italic, label, target, angle, bare, domain] = match;
    if (escaped) push(escaped);
    else if (code !== undefined) push(code, { code:true });
    else if (bold) items.push(...inline(bold, { ...style, bold:true }, link));
    else if (strike) items.push(...inline(strike, { ...style, strikethrough:true }, link));
    else if (italic) items.push(...inline(italic, { ...style, italic:true }, link));
    else if (label) {
      if (linkUrl(target)) items.push(...inline(label, style, target));
      else push(all);
    } else if (angle || bare) {
      let url = angle || bare, rest = '';
      if (bare) {
        const tail = url.match(/[.,;:!?'"*~\]}…]+$/)?.[0] ?? '';
        url = url.slice(0, url.length - tail.length);
        rest = tail;
        if (url.endsWith(')') && !url.includes('(')) { url = url.slice(0, -1); rest = ')'+rest; }
      }
      if (!link && linkUrl(url)) items.push({ content:url, annotations:{ ...style }, link:url });
      else push(url);
      push(rest);
    } else if (domain) {
      // 글 속의 제품 이름이나 파일 이름과 헷갈리지 않게, 경로가 있거나 한 줄에 주소만 있을 때만 링크로 바꾼다.
      const url = domain.replace(/[.,;:!?'"*~\])}…]+$/, ''), rest = domain.slice(url.length);
      const line = source.slice(source.lastIndexOf('\n', match.index) + 1).split('\n')[0].trim();
      if (!link && !rest.includes('…') && (url.includes('/') || line === all) && linkUrl('https://'+url)) {
        items.push({ content:url, annotations:{ ...style }, link:'https://'+url });
        push(rest);
      } else push(all);
    } else push('\n');
  }
  push(source.slice(end));
  return items;
}

function richText(items) {
  const result = [];
  for (const { content, annotations = {}, link } of items) {
    for (let start = 0; start < content.length;) {
      let end = Math.min(content.length, start + 2000);
      if (end < content.length && /[\uD800-\uDBFF]/.test(content[end - 1])) end--;
      result.push({ type:'text', text:{ content:content.slice(start, end), ...(link ? { link:{ url:link } } : {}) }, annotations });
      start = end;
    }
  }
  return result;
}

function textBlocks(type, source, data = {}) {
  const parts = richText(type === 'code' ? [{ content:source }] : inline(source));
  const blocks = [];
  for (let start = 0; start === 0 || start < parts.length; start += 100) {
    blocks.push({ type, data:{ ...data, rich_text:parts.slice(start, start + 100) }, children:[] });
  }
  return blocks;
}

function tableBlock(rows) {
  const cells = rows.map(row => row.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/)
    .map(cell => richText(inline(cell.trim()))));
  const width = Math.max(...cells.map(row => row.length));
  return { type:'table', data:{ table_width:width, has_column_header:true, has_row_header:false },
    children:cells.map(row => ({ type:'table_row', data:{ cells:Array.from({ length:width }, (_, i) => row[i] ?? []) }, children:[] })) };
}

export function toBlocks(source) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const root = [];
  let stack = [], prose = null;
  const parentOf = indent => {
    while (stack.length && stack.at(-1).indent >= indent) stack.pop();
    return stack.at(-1)?.block.children ?? root;
  };
  const flush = () => {
    if (!prose) return;
    if (prose.item) {
      const [first, ...rest] = textBlocks(prose.type, prose.lines.join('\n'), prose.data);
      Object.assign(prose.item.data, first.data);
      prose.item.children.unshift(...rest.map(block => ({ ...block, type:'paragraph', data:{ rich_text:block.data.rich_text } })));
    } else prose.into.push(...textBlocks(prose.type, prose.lines.join('\n')));
    prose = null;
  };
  const place = (indent, ...blocks) => {
    flush();
    parentOf(indent).push(...blocks);
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const indent = line.match(/^\s*/)[0].replaceAll('\t', '    ').length;
    const fence = line.match(/^(\s*)(`{3,}|~{3,})\s*([^`]*)$/);
    if (fence) {
      const body = [];
      const close = new RegExp('^\\s*'+fence[2][0]+'{'+fence[2].length+',}\\s*$');
      for (i++; i < lines.length && !close.test(lines[i]); i++) {
        body.push(lines[i].slice(0, fence[1].length).trim() ? lines[i] : lines[i].slice(fence[1].length));
      }
      const name = fence[3].trim().split(/\s+/)[0].toLowerCase();
      const language = languageAliases[name] ?? name;
      place(indent, ...textBlocks('code', body.join('\n'), { language:languages.has(language) ? language : 'plain text' }));
      continue;
    }
    if (!line.trim()) { flush(); continue; }
    const heading = line.match(/^ {0,3}(#{1,6})\s+(.+?)(?:\s+#+)?\s*$/);
    if (heading) { place(0, ...textBlocks('heading_'+Math.min(4, heading[1].length), heading[2])); continue; }
    if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) { place(0, { type:'divider', data:{}, children:[] }); continue; }
    if (line.includes('|') && lines[i + 1]?.includes('|') && tableRule.test(lines[i + 1])) {
      const rows = [line];
      for (i += 2; i < lines.length && lines[i].includes('|'); i++) rows.push(lines[i]);
      i--;
      place(indent, tableBlock(rows));
      continue;
    }
    if (/^\s*>/.test(line)) {
      const quoted = [];
      for (; i < lines.length && /^\s*>/.test(lines[i]); i++) quoted.push(lines[i].replace(/^\s*>\s?/, ''));
      i--;
      place(indent, ...textBlocks('quote', quoted.join('\n')));
      continue;
    }
    if (/!\[(?:\\.|[^\\\]])*\]\([^)\s]+\)/.test(line)) {
      let end = 0;
      const outside = line.replace(/`+[^`]*`+/g, code => ' '.repeat(code.length));
      const found = [...outside.matchAll(/!\[((?:\\.|[^\\\]])*)\]\(([^)\s]+)\)/g)]
        .filter(match => match[2].startsWith('assets/drafts/') || linkUrl(match[2]));
      if (found.length) {
        for (const match of found) {
          const before = line.slice(end, match.index);
          if (before.trim()) place(indent, ...textBlocks('paragraph', before.trim()));
          place(indent, { type:'image', data:{ source:match[2] }, children:[] });
          end = match.index + match[0].length;
        }
        if (line.slice(end).trim()) place(indent, ...textBlocks('paragraph', line.slice(end).trim()));
        continue;
      }
    }
    const item = line.match(listItem);
    // 번호가 끊긴 항목은 노션에서 1번부터 다시 매겨지므로 글자 그대로 둔다.
    const number = item && /^\d/.test(item[2]) ? Number.parseInt(item[2], 10) : null;
    if (item) {
      flush();
      const into = parentOf(indent);
      const previous = into.at(-1);
      const follows = previous?.type === 'numbered_list_item' ? previous.number + 1 : 1;
      if (number === null || number === follows) {
        const todo = number === null && item[3].match(/^\[([ xX])\]\s+(.*)$/);
        const type = todo ? 'to_do' : number === null ? 'bulleted_list_item' : 'numbered_list_item';
        const block = { type, data:{ rich_text:[], ...(todo ? { checked:todo[1] !== ' ' } : {}) }, children:[], number };
        into.push(block);
        stack.push({ indent, block });
        prose = { type, item:block, lines:[todo ? todo[2] : item[3]], data:todo ? { checked:todo[1] !== ' ' } : {} };
        continue;
      }
    }
    if (prose && !item) { prose.lines.push(prose.item ? line.trim() : line.trimEnd()); continue; }
    flush();
    prose = { type:'paragraph', into:parentOf(indent), lines:[line.trimEnd()] };
  }
  flush();
  return root;
}

export function splitDraft({ title, content }) {
  if (title.trim()) return { title:title.trim(), content };
  const lines = content.replace(/\r\n?/g, '\n').split('\n');
  const first = lines.findIndex(line => line.trim());
  if (first < 0 || imageOnly.test(lines[first])) return { title:'이미지 메모', content };
  if (/^\s*(?:`{3}|~{3})/.test(lines[first])) return { title:'기술 메모', content };
  return { title:lines[first].trim().replace(/^#{1,6}\s+/, ''), content:lines.slice(first + 1).join('\n') };
}

class NotionError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}

function client(token) {
  let next = 0;
  return async function call(method, path, body) {
    const form = body instanceof FormData;
    for (let attempt = 1;; attempt++) {
      const wait = next - Date.now();
      if (wait > 0) await new Promise(done => setTimeout(done, wait));
      next = Date.now() + 350;
      let response;
      try {
        response = await fetch(api+path, { method, signal:AbortSignal.timeout(120_000), redirect:'error',
          headers:{ Authorization:'Bearer '+token, 'Notion-Version':'2026-12-01', ...(body && !form ? { 'Content-Type':'application/json' } : {}) },
          body:body && !form ? JSON.stringify(body) : body });
      } catch (error) {
        if (method === 'GET' && attempt < 4) { next = Date.now() + 1000 * 2 ** attempt; continue; }
        throw new NotionError('노션에 연결하지 못했습니다. '+(error.cause?.code ?? error.name));
      }
      if (response.ok) return response.json();
      // 추가 요청은 서버가 처리하지 않은 것이 분명한 응답에만 다시 보낸다.
      const retry = [429, 529].includes(response.status) || (method === 'GET' && response.status >= 500);
      if (retry && attempt < 5) {
        next = Date.now() + 1000 * Math.min(60, Number(response.headers.get('retry-after')) || 2 ** attempt);
        continue;
      }
      const detail = await response.json().catch(() => ({}));
      const hint = response.status === 401 ? '.env 파일의 NOTION_TOKEN을 확인해 주세요.' :
        response.status === 403 ? '연결의 읽기 · 추가 · 수정 권한을 확인해 주세요.' :
        response.status === 404 ? '페이지에 연결이 추가되어 있는지 확인해 주세요.' : String(detail.message ?? '').slice(0, 300);
      throw new NotionError('노션 응답 '+response.status+'. '+hint, response.status);
    }
  };
}

async function children(call, id) {
  const result = [];
  let cursor = null;
  do {
    const page = await call('GET', 'blocks/'+id+'/children?page_size=100'+(cursor ? '&start_cursor='+encodeURIComponent(cursor) : ''));
    result.push(...page.results);
    cursor = page.has_more ? page.next_cursor : null;
  } while (cursor);
  return result;
}

const payload = block => ({ object:'block', type:block.type, [block.type]:{ ...block.data,
  ...(block.type === 'table' ? { children:block.children.slice(0, 100).map(payload) } : {}) } });

async function append(call, parent, blocks, after = null) {
  const ids = [];
  for (let start = 0; start < blocks.length;) {
    const batch = [];
    let size = 0;
    while (start + batch.length < blocks.length && batch.length < 100) {
      const value = payload(blocks[start + batch.length]);
      size += Buffer.byteLength(JSON.stringify(value));
      if (batch.length && size > 400_000) break;
      batch.push(value);
    }
    const { results } = await call('PATCH', 'blocks/'+parent+'/children', { children:batch, ...(after ? { position:{ type:'after_block', after_block:{ id:after } } } : {}) });
    check(results.length === batch.length && results.every((block, i) => block.type === batch[i].type), '노션이 돌려준 블록이 보낸 것과 다릅니다.');
    for (const [i, created] of results.entries()) {
      const block = blocks[start + i];
      const rest = block.type === 'table' ? block.children.slice(100) : block.children;
      ids.push(created.id);
      if (rest.length) await append(call, created.id, rest);
    }
    if (after) after = ids.at(-1);
    start += batch.length;
  }
  return ids;
}

async function prepareImages(call, blocks, images, limit, notices, uploads = new Map()) {
  const result = [];
  for (const block of blocks) {
    if (block.type !== 'image') {
      result.push({ ...block, children:await prepareImages(call, block.children, images, limit, notices, uploads) });
      continue;
    }
    const { source } = block.data;
    if (!source.startsWith('assets/drafts/')) {
      result.push({ ...block, data:{ type:'external', external:{ url:source } } });
      continue;
    }
    if (!uploads.has(source)) {
      const bytes = images.get(source);
      const type = imageTypes[posix.extname(source).slice(1).toLowerCase()];
      let id = null;
      if (!bytes) notices.push(source+' · 검증된 첨부가 아니라 제외');
      else if (!type) notices.push(source+' · 노션이 받지 않는 이미지 형식이라 제외');
      else if (bytes.length > limit) notices.push(source+' · '+(bytes.length / 1048576).toFixed(1)+'MB로 노션 한도 '+(limit / 1048576).toFixed(0)+'MB를 넘어 제외');
      else {
        id = (await call('POST', 'file_uploads', { filename:posix.basename(source), content_type:type })).id;
        const form = new FormData();
        form.append('file', new Blob([bytes], { type }), posix.basename(source));
        const sent = await call('POST', 'file_uploads/'+id+'/send', form);
        check(sent.status === 'uploaded', source+': 노션 업로드를 확인하지 못했습니다.');
      }
      uploads.set(source, id);
    }
    if (uploads.get(source)) result.push({ ...block, data:{ type:'file_upload', file_upload:{ id:uploads.get(source) } } });
  }
  return result;
}

function readJson(path) {
  try { return JSON.parse(readFileSync(path, 'utf8')); }
  catch { throw new Error(path+'을 읽지 못했습니다. 파일을 확인해 주세요.'); }
}

function writeLedger(ledger) {
  mkdirSync('.notion', { recursive:true });
  writeFileSync(ledgerPath+'.tmp', JSON.stringify(ledger, null, 2)+'\n');
  renameSync(ledgerPath+'.tmp', ledgerPath);
}

const plain = block => (block[block.type]?.rich_text ?? []).map(item => item.plain_text ?? item.text?.content ?? '').join('');

async function removePartial(call, page, entry, me) {
  // 중간에 끊긴 반영만 지운다. 이 연결이 그 시각 이후에 만든 같은 제목의 토글만 대상이다.
  const since = Math.floor(Date.parse(entry.startedAt) / 60000) * 60000;
  const ours = block => block?.created_by?.id === me.id && Date.parse(block.created_time) >= since;
  const existing = await children(call, page);
  for (const [i, block] of existing.entries()) {
    if (block.type !== 'heading_4' || !ours(block) || plain(block) !== entry.title) continue;
    await call('DELETE', 'blocks/'+block.id);
    if (existing[i - 1]?.type === 'divider' && ours(existing[i - 1])) await call('DELETE', 'blocks/'+existing[i - 1].id);
  }
}

// index.html의 스위치가 켜진 시각을 적는다. 그 뒤에 저장한 자료만 노션에 등록한다.
function enabledSince() {
  return existsSync(autoPath) ? readJson(autoPath).since ?? null : null;
}

async function withLock(run) {
  for (const end = Date.now() + 180_000;;) {
    try { writeFileSync(lockPath, String(process.pid), { flag:'wx' }); break; }
    catch (error) {
      if (error.code !== 'EEXIST') throw error;
      if (!alive(Number(readFileSync(lockPath, 'utf8')))) { rmSync(lockPath, { force:true }); continue; }
      check(Date.now() < end, '다른 노션 등록이 끝나지 않았습니다. 잠시 뒤 다시 실행해 주세요.');
      await new Promise(done => setTimeout(done, 500));
    }
  }
  try { return await run(); }
  finally { rmSync(lockPath, { force:true }); }
}

function alive(pid) {
  try { process.kill(pid, 0); return true; }
  catch (error) { return error.code === 'EPERM'; }
}

async function trash(call, id) {
  // 노션에서 이미 지운 블록이면 할 일이 없다.
  try { await call('DELETE', 'blocks/'+id); }
  catch (error) { if (![400, 404].includes(error.status)) throw error; }
}

export async function syncNotion(drafts, images) {
  const since = enabledSince();
  if (!since) {
    console.log('노션 자동 등록이 꺼져 있어 노션 반영은 제외했습니다.');
    return;
  }
  const token = readToken();
  check(token, 'NOTION_TOKEN이 없어 노션에 반영하지 못했습니다. .env 파일을 확인해 주세요.');
  await withLock(() => syncDrafts(drafts, images, since, token));
}

async function syncDrafts(drafts, images, since, token) {
  const pages = readJson(pagesPath);
  const ledger = existsSync(ledgerPath) ? readJson(ledgerPath) : {};
  const hashOf = draft => createHash('sha256').update(JSON.stringify([draft.category, draft.title, draft.content])).digest('hex');
  const current = draft => {
    const entry = ledger[draft.id];
    return entry?.state === 'done' && !entry.trash && (!entry.hash || entry.hash === hashOf(draft));
  };
  const targets = drafts.filter(draft => ledger[draft.id] || Date.parse(draft.createdAt) >= Date.parse(since));
  const pending = targets.filter(draft => !current(draft));
  const notices = [], failures = [];
  let added = 0, changed = 0;
  if (pending.length) {
    const call = client(token);
    const me = await call('GET', 'users/me');
    const limit = Math.min(singlePartLimit, me.bot?.workspace_limits?.max_file_upload_size_in_bytes ?? 5 * 1024 * 1024);
    const save = (id, entry) => { ledger[id] = entry; writeLedger(ledger); };
    const clear = async id => {
      const { trash:ids = [], ...entry } = ledger[id];
      for (const block of ids) await trash(call, block);
      save(id, entry);
    };
    for (const draft of pending) {
      const note = splitDraft(draft);
      try {
        const page = pages[draft.category];
        check(page, draft.category+'에 대응하는 노션 페이지가 없습니다. '+pagesPath+'에 추가해 주세요.');
        if (ledger[draft.id]?.trash) await clear(draft.id);
        if (current(draft)) continue;
        const entry = ledger[draft.id];
        const old = entry?.state === 'done' ? { page:entry.page, block:entry.block, divider:entry.divider } : entry?.old;
        if (entry?.state === 'started') await removePartial(call, entry.page, entry, me);
        const body = await prepareImages(call, toBlocks(note.content), images, limit, notices);
        const existing = await children(call, page);
        const [heading] = textBlocks('heading_4', note.title, { is_toggleable:true });
        // 등록한 뒤 고친 자료는 원래 자리 바로 뒤에 새로 만들고 이전 토글을 휴지통으로 옮긴다.
        const after = old?.page === page && existing.some(block => block.id === old.block) ? old.block : null;
        const divider = !after && existing.some(block => block.type === 'divider') && existing.at(-1).type !== 'divider';
        save(draft.id, { state:'started', page, title:heading.data.rich_text.map(item => item.text.content).join(''), startedAt:new Date().toISOString(), ...(old ? { old } : {}) });
        const ids = await append(call, page, [...(divider ? [{ type:'divider', data:{}, children:[] }] : []), { ...heading, children:body }], after);
        save(draft.id, { state:'done', page, hash:hashOf(draft), block:ids.at(-1), divider:divider ? ids[0] : after ? old.divider : undefined, doneAt:new Date().toISOString(),
          ...(old ? { trash:[old.block, ...(after ? [] : [old.divider])].filter(Boolean) } : {}) });
        if (old) { await clear(draft.id); changed++; }
        else added++;
      } catch (error) {
        failures.push(note.title.slice(0, 40)+' · '+error.message);
        if ([401, 403].includes(error.status)) break;
      }
    }
  }
  console.log('노션 반영 '+added+'건 · 수정 '+changed+'건 · 기존 반영 '+(targets.length - pending.length)+'건 · 등록 대상 제외 '+(drafts.length - targets.length)+'건 · 실패 '+failures.length+'건');
  for (const notice of notices) console.log('노션 이미지 제외 · '+notice);
  if (failures.length) throw Object.assign(new Error('노션에 반영하지 못한 자료가 있습니다. drafts.json은 그대로 두었습니다. 원인을 고친 뒤 다시 실행해 주세요.\n'+failures.join('\n')), { failures });
}

function readDrafts() {
  if (!existsSync('drafts.json')) return { source:'', drafts:[], images:new Map() };
  const source = readFileSync('drafts.json', 'utf8');
  const drafts = source.trim() ? JSON.parse(source) : [];
  const images = new Map();
  for (const { content } of drafts) for (const [path] of content.matchAll(/assets\/drafts\/[A-Za-z0-9][A-Za-z0-9._-]*/g)) {
    if (existsSync(path) && lstatSync(path).isFile()) images.set(path, readFileSync(path));
  }
  return { source, drafts, images };
}

async function watch() {
  const readStatus = () => { try { return JSON.parse(readFileSync(statusPath, 'utf8')); } catch { return {}; } };
  const running = readStatus();
  if (running.pid !== process.pid && Date.now() - Date.parse(running.at) < 25_000 && alive(running.pid)) return;
  let error = null, seen = null, retryAt = 0, activeAt = Date.now();
  const beat = () => {
    writeFileSync(statusPath+'.tmp', JSON.stringify({ pid:process.pid, at:new Date().toISOString(), error }));
    renameSync(statusPath+'.tmp', statusPath);
  };
  beat();
  const timer = setInterval(() => { try { beat(); } catch { /* 다음 차례에 다시 쓴다. */ } }, 5000);
  try {
    // 스위치가 꺼지거나 한 시간 동안 새로 저장한 자료가 없으면 끝낸다. 다음 저장 때 페이지가 다시 실행한다.
    for (let since; (since = enabledSince()) && Date.now() - activeAt < 3_600_000 && readStatus().pid === process.pid;) {
      try {
        const { source, drafts, images } = readDrafts();
        const now = since+source;
        if (now !== seen || (error && Date.now() >= retryAt)) {
          if (now !== seen) activeAt = Date.now();
          seen = now;
          await syncNotion(drafts, images);
          if (error) { error = null; beat(); }
        }
      } catch (failure) {
        error = (failure.failures ?? [failure.message]).join('\n');
        retryAt = Date.now() + 60_000;
        beat();
      }
      await new Promise(done => setTimeout(done, 1500));
    }
  } finally {
    clearInterval(timer);
    if (readStatus().pid === process.pid) rmSync(statusPath, { force:true });
  }
}

function register(add) {
  // 주소에 담긴 값은 명령에 넘기지 않으므로 다른 웹 페이지가 불러도 watch만 실행된다.
  const key = 'HKCU\\Software\\Classes\\devtrack';
  const command = 'conhost.exe --headless cmd.exe /d /c ""node" "'+fileURLToPath(import.meta.url)+'" watch"';
  const steps = add ? [
    ['add', key, '/ve', '/d', 'URL:DevTrack', '/f'],
    ['add', key, '/v', 'URL Protocol', '/d', '', '/f'],
    ['add', key+'\\shell\\open\\command', '/ve', '/d', command, '/f']
  ] : [['delete', key, '/f']];
  check(process.platform === 'win32' && steps.every(args => spawnSync('reg.exe', args, { stdio:['ignore', 'ignore', 'inherit'] }).status === 0), 'Windows에 등록 정보를 쓰지 못했습니다.');
  console.log(add ? '노션 자동 등록 실행 주소 등록 완료' : '노션 자동 등록 실행 주소 해제 완료');
}

async function checkSetup() {
  const token = readToken();
  check(token, 'NOTION_TOKEN이 없습니다. .env 파일에 토큰을 입력해 주세요.');
  const pages = readJson(pagesPath);
  const call = client(token);
  await call('GET', 'users/me');
  const missing = [];
  for (const [category, page] of Object.entries(pages)) {
    try { await call('GET', 'blocks/'+page+'/children?page_size=1'); }
    catch (error) {
      if (error.status !== 404) throw error;
      missing.push(category);
    }
  }
  check(!missing.length, '연결이 접근할 수 없는 노션 페이지가 있습니다: '+missing.join(', '));
  console.log('노션 페이지 '+Object.keys(pages).length+'개 접근 확인');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.chdir(fileURLToPath(new URL('..', import.meta.url)));
  const run = { check:checkSetup, watch, register:() => register(true), unregister:() => register(false) }[process.argv[2]];
  try {
    check(process.argv.length === 3 && run, '사용법: node scripts/notion-sync.mjs check | watch | register | unregister');
    await run();
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
