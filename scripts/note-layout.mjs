import { readFileSync } from 'node:fs';
import { posix } from 'node:path';

const top = '<a name="devtrack-top"></a>\n\n';
const latest = '<a name="devtrack-latest"></a>\n\n';
const nav = (name, body) => '<!-- devtrack-'+name+' -->\n'+body+'\n<!-- /devtrack-'+name+' -->\n';
const names = ['development', 'operations', 'ai', 'frontend-design'];

// README의 표시 순서와 상대 경로
export function navigation() {
  const pages = new Map();
  const root = readFileSync('README.md','utf8');
  const sections = root.split(/^## /m).slice(1);
  if (sections.length !== names.length) throw new Error('README.md 영역을 확인하세요.');
  function add(section, index, source, dir='') {
    const links = [];
    for (const [,label,rel] of source.matchAll(/\[([^\]\n]+)\]\(((?:[\w-]+\/)*notes\.md)\)/g)) {
      const path = dir+rel;
      if (pages.has(path)) throw new Error('중복 목차 링크: '+path);
      const page = {path, label:label.split(' (')[0], section, index, links};
      links.push(page);
      pages.set(path,page);
    }
  }
  sections.forEach((s,i) => add(s.split(/\r?\n/)[0], 'README.md#'+names[i], s));
  const interview = readFileSync('interview/README.md','utf8');
  add('인터뷰', 'interview/README.md', interview.replace(/^- .*\]\(notes\.md\).*$/m,''), 'interview/');
  return pages;
}

export function bodyOf(source) {
  if (!source.startsWith(top)) {
    if (source.includes('<!-- devtrack-header -->') || source.includes('<!-- devtrack-footer -->'))
      throw new Error('노트 내비게이션 시작 위치가 손상됐습니다.');
    return source;
  }
  const header = /^([^\n]+\n)\n<!-- devtrack-header -->\n[^\n]+\n\n[^\n]+\n<!-- \/devtrack-header -->\n/;
  const footer = /\n<!-- devtrack-footer -->\n[^\n]+\n<!-- \/devtrack-footer -->\n$/;
  const framed = source.slice(top.length);
  if (!header.test(framed) || !footer.test(framed) || framed.split(latest).length !== 2)
    throw new Error('노트의 자동 내비게이션 영역을 확인하세요.');
  return framed.replace(header,'$1').replace(footer,'').replace(latest,'');
}

export function markdownLines(lines) {
  const structural = /^\s*(?:>|#{1,6}(?:\s|$)|[-+*]\s|\d{1,9}[.)]\s|\[[^\]]+\]:|<(?=[!/?a-z])|!\[|(?:[-*_]{3,}|=+)\s*$)/i;
  const tableRule = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;
  const protectedLines = new Set();
  let fence = null;
  for (const [index, line] of lines.entries()) {
    const syntax = line.replace(/^(?: {0,3}>\s?)+/, '').replace(/^ {0,3}(?:[-+*]|\d{1,9}[.)])\s+/, '');
    const marker = syntax.match(/^ *(~{3,}|\x60{3,})(.*)$/);
    if (fence || marker) {
      protectedLines.add(index);
      if (!fence) fence = marker[1];
      else if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = null;
    }
    if (/^(?: {4}| {0,3}\t)/.test(line)) protectedLines.add(index);
    if (line.includes('|') && tableRule.test(line) && index > 0) {
      protectedLines.add(index - 1);
      for (let next = index; next < lines.length && lines[next].includes('|'); next++) protectedLines.add(next);
    }
  }
  const isProse = index => !!lines[index]?.trim() && !protectedLines.has(index) && !structural.test(lines[index]);
  return { protectedLines, isProse };
}

function memoOffsets(source) {
  const lines = source.split('\n');
  const {protectedLines} = markdownLines(lines);
  const offsets = [];
  let offset = 0;
  for (const [i,line] of lines.entries()) {
    if (!protectedLines.has(i) && /^<details>\r?$/.test(line) && lines[i+1]?.startsWith('<summary><strong>')) {
      const prev = lines[i-1] ?? '';
      offsets.push(/^<!-- devtrack-draft-id: .+ -->\r?$/.test(prev) ? offset-prev.length-1 : offset);
    }
    offset += line.length+1;
  }
  return offsets;
}

export function withNavigation(path, source, pages) {
  const page = pages.get(path);
  if (!page) throw new Error(path+': README 목차 링크가 없습니다.');
  const {links,section,index} = page;
  const relative = target => posix.relative(posix.dirname(path),target);
  const link = (label,target) => '['+label+']('+relative(target)+')';
  const home = link('전체 목차','README.md');
  const area = section==='AI' ? link('AI 목차','ai/README.md') : link(section+' 목차',index);
  const menu = links.map(p => p===page ? '**'+p.label+'**' : link(p.label,p.path));
  if (path==='interview/notes.md') menu.push(link('주제별 인터뷰','interview/README.md'));
  const entries = memoOffsets(source);
  const at = entries.at(-1);
  const first = source.indexOf('\n')+1;
  if (!first || !source.startsWith('#') || !at || at<first) throw new Error(path+': 노트 제목 또는 토글 누락');
  const header = nav('header', home+' › '+area+'　·　메모 **'+entries.length+'**개　·　[최신 메모 ↓](#devtrack-latest)\n\n'+menu.join(' · '));
  const i = links.indexOf(page);
  const prev = links[i-1];
  const next = links[i+1];
  const bottom = ['[↑ 맨 위로](#devtrack-top)',home,area];
  if (prev) bottom.push(link('← 이전 · '+prev.label,prev.path));
  if (next) bottom.push(link('다음 · '+next.label+' →',next.path));
  const footer = nav('footer',bottom.join('　|　'));
  return top+source.slice(0,first)+'\n'+header+source.slice(first,at)+latest+source.slice(at)+'\n'+footer;
}

// 원본 헤더에서 픽셀 크기만 읽기
function dimensions(b) {
  if (b.length < 10) return;
  if (b.length>=24 && b.toString('ascii',1,4)==='PNG') return [b.readUInt32BE(16),b.readUInt32BE(20)];
  if (b.toString('ascii',0,3)==='GIF') return [b.readUInt16LE(6),b.readUInt16LE(8)];
  if (b.length>=30 && b.toString('ascii',8,12)==='WEBP') {
    switch (b.toString('ascii',12,16)) {
      case 'VP8X': return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
      case 'VP8 ': return [b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383];
      case 'VP8L': return [1+(b.readUInt32LE(21)&16383),1+((b.readUInt32LE(21)>>>14)&16383)];
    }
  }
  if (b.readUInt16BE(0)!==0xffd8) return;
  for (let i=2; i+9<=b.length && b[i]===255;) {
    const type=b[i+1];
    if (type===255) { i++; continue; }
    if (type===0xda || type===0xd9) break;
    if (type>=0xc0 && type<=0xcf && ![0xc4,0xc8,0xcc].includes(type))
      return [b.readUInt16BE(i+7),b.readUInt16BE(i+5)];
    i+=2+b.readUInt16BE(i+2);
  }
}

const standalone = /^( *)!\[((?:\\.|[^\]\\])*)\]\(((?:\.\.\/)+assets\/[\w./-]+)\)([ \t]*)$/;
const escapeAttr = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

export function formatImages(path, pieces, protectedLines, readImage) {
  const lines = pieces.filter((_,i)=>i%2===0);
  const images = new Set();
  for (const [i,line] of lines.entries()) {
    if (protectedLines.has(i)) continue;
    const match = line.match(standalone);
    if (!match) continue;
    const [,indent,alt,src,tail] = match;
    const asset = posix.join(posix.dirname(path),src);
    if (!/^assets\/[\w-]+\/[\w.-]+$/.test(asset)) continue;
    const image = readImage(asset);
    if (image===undefined) continue;
    if (!image?.length) throw new Error(path+': 첨부 이미지 누락 '+asset);
    const [w,h] = dimensions(image) ?? [];
    if (!w || !h) continue;
    const code = /코드|터미널|콘솔|\b(?:code|terminal|console|snippet|sql)\b/i.test((alt+' '+posix.basename(src)).replaceAll('_',' '));
    const width = Math.max(1,Math.min(w,code?800:600,Math.floor(800*w/h)));
    const lineBreak = tail.endsWith('  ') && lines[i+1]?.trim() ? '<br>' : '';
    pieces[2*i] = indent+'<a href="'+src+'"><img src="'+src+'" alt="'+escapeAttr(alt)+'" width="'+width+'"></a>'+lineBreak;
    if (!indent) images.add(i);
  }
  const eol = pieces[1] || '\n';
  let group = [];
  function fold() {
    if (group.length<2) return;
    const start = group[0]*2, end = group.at(-1)*2;
    const title = '<summary>🖼️ 첨부 이미지 '+group.length+'장 보기</summary>';
    pieces[start] = '<details>'+eol+title+eol+eol+pieces[start];
    pieces[end] += eol+eol+'</details>'+eol;
  }
  for (const i of images) {
    if (group.length && lines.slice(group.at(-1)+1,i).some(l=>l.trim())) {
      fold();
      group = [];
    }
    group.push(i);
  }
  fold();
  return pieces.join('');
}
