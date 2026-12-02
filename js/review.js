// 12/3 성리중 연수 복기 — 단계·프롬프트는 content.js(연수 사이트에서 자동으로 옮김), 결과는 data.js(익명 합계)
import { STEPS, PROMPTS, MOODS } from './content.js';
import { DATA } from './data.js';

const SITE = 'https://han.gl/261203';
const COLOR = '#f4731c';
const $ = (id) => document.getElementById(id);
const rel = (u) => (u && u.startsWith('/') ? u.slice(1) + '/' : u);   // /seat → seat/, /monitor → monitor/
const emojiSrc = (c) => `emoji/${c}.svg`;
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (v != null && v !== false) e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(2)) if (c != null && c !== false) e.append(c);
  return e;
}
let toastT = 0;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), 2200); }
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* 아래로 */ }
  const ta = el('textarea', { readonly: true, style: 'position:fixed;top:-1000px;opacity:0' }); ta.value = text;
  document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  ta.remove(); return ok;
}

const TROUBLE = [
  ['「확인되지 않은 앱」이 뜸', '내가 만든 앱이라 정상이에요. 내 계정 → 고급 → (안전하지 않음)으로 이동 → 허용'],
  ['사본 만들기·승인이 막힘(학교 계정 제한)', '개인 구글 계정으로 해요'],
  ['「현재 파일을 열 수 없습니다」', '크롬에 구글 계정이 여러 개 로그인된 경우예요. script.google.com 에서 오른쪽 위 계정을 바꿔 프로젝트를 열어요'],
  ['HTML 파일이 「제목 없음.html」로 생김', '파일 옆 ⋮ → 이름 변경하기 → index (소문자, .html 은 저절로 붙음)'],
  ['짝이 학생 주소를 열면 구글 로그인이 나옴', '배포할 때 액세스가 「나만」이었어요. 배포 관리 → ✏️ → 액세스: 모든 사용자 → 새 버전'],
  ['코드를 고쳤는데 학생 화면이 그대로', '저장만 하면 안 바뀌어요. 배포 → 배포 관리 → ✏️ → 버전: 새 버전 → 배포 (주소는 그대로)'],
  ['「새 배포」를 눌러 주소가 바뀜', '새 주소를 다시 나눠 주거나, 앞으로는 배포 관리 → 새 버전으로'],
  ['화면에 오류 글이 나옴', '그 글을 그대로 복사해 같은 Gemini 대화에 「이 오류를 고쳐 줘」와 함께 붙여 넣기 → 고친 파일만 다시 붙이고 새 버전'],
  ['교과 일기에 「나이스 시간표가 없어요」', '그 반 시간표가 아직 올라가지 않은 주예요. 날짜·교시를 직접 골라 써요. 학교 코드·인증키도 확인'],
  ['권한 창에 「외부 서비스에 연결」이 있음', '나이스 API를 부르는 권한이라 허용해야 시간표가 나와요'],
  ['화면 모니터링 학생 프로그램이 안 열림', '「Windows의 PC 보호」 → 추가 정보 → 실행. 학교 보안 프로그램이 막으면 짝과 함께'],
  ['패들렛에 「페이지를 마크다운으로 복사」가 없음', 'PC에서 공유 창을 맨 아래까지 내리기'],
  ['분할앱에 명렬표가 안 붙음', '화면 빈 곳을 한 번 누르고 Ctrl+V. 1명당 2쪽인지 확인'],
  ['Gemini 사용량 한도', '옆 선생님 계정과 함께'],
];

// ---------- 블록 ----------
const note = (html) => el('div', { class: 'note', html });
function promptBlock(b) {
  const text = PROMPTS[b.key] || '';
  const btn = el('button', { type: 'button', class: 'btn copy' }, '📋 복사');
  btn.onclick = async () => { const ok = await copyText(text); btn.textContent = ok ? '✓ 복사했어요' : '드래그해서 복사해 주세요'; setTimeout(() => { btn.textContent = '📋 복사'; }, 2200); };
  return el('div', { class: 'prompt small' }, el('div', { class: 'prompt-head' }, el('b', {}, b.title), btn), el('pre', { class: 'prompt-text', tabindex: '0' }, text));
}
function moreBlock(b) {
  return el('div', { class: 'more' }, el('div', { class: 'more-head' }, el('b', {}, b.title), el('span', { class: 'muted small' }, b.sub || '누르면 복사돼요')),
    el('div', { class: 'more-row' }, b.items.map((it) => {
      const c = el('button', { type: 'button', class: 'chip', title: it.text }, it.label);
      c.onclick = async () => toast((await copyText(it.text)) ? '복사했어요: ' + it.text.slice(0, 28) + '…' : '복사가 막혔어요');
      return c;
    })));
}
const shots = (list) => el('div', { class: 'shots' }, list.map((o) => el('figure', {},
  el('img', { src: `img/guide/${o.src}.jpg`, alt: o.cap || '', loading: 'lazy', 'data-zoom': '1' }), o.cap ? el('figcaption', {}, o.cap) : null)));
const tasksBlock = (b) => el('ol', { class: 'tasks' }, b.items.map((t) => el('li', { class: t.optional ? 'opt' : '' },
  el('div', { class: 't-text', html: t.text }),
  t.hint ? el('div', { class: 't-hint', html: '💡 ' + t.hint }) : null,
  t.img ? shots(t.img) : null)));
const linksBlock = (b) => el('div', { class: 'links' }, b.items.map((l) => {
  const hid = !l.url;   // 공개하지 않는 주소 → 연수 사이트로
  return el('a', { class: 'link-btn', href: hid ? SITE : rel(l.url), target: '_blank', rel: 'noopener' },
    el('img', { src: emojiSrc(l.emoji || '1f4bb'), alt: '' }),
    hid ? l.label.replace(/ 열기$/, '') + ' (연수 때 연수 사이트에서)' : l.label, ' ↗');
}));
const checkBlock = (b) => el('details', { class: 'quiz' }, el('summary', {}, '🔎 ' + b.q + ' (눌러서 답 보기)'),
  el('ol', {}, b.options.map((o, i) => el('li', { class: i === b.answer ? 'ans' : '' }, o + (i === b.answer ? ' ✓' : '')))),
  b.ok ? el('div', { class: 'small', html: b.ok.replace(/^✓\s*/, '') }) : null);
const READY = !!DATA.ready;
function moodResult() {
  if (!READY || !DATA.mood) return note('📊 오늘 기분은 이름 없이 모은 결과만, 연수가 끝난 뒤 여기에 실려요.');
  const m = DATA.mood, max = Math.max(1, ...m.counts);
  return el('div', { class: 'result' }, el('div', { class: 'r-head' }, `오늘 기분 · ${m.n}명 응답`), el('div', { class: 'bars' }, MOODS.map((mo, i) => el('div', { class: 'bar-row' },
    el('img', { src: emojiSrc(mo.emoji), alt: '' }), el('span', {}, mo.label),
    el('span', { class: 'bar' }, el('i', { style: `width:${(m.counts[i] / max) * 100}%;background:${mo.color}` })), el('b', {}, m.counts[i] + '명')))));
}
function blockNode(b) {
  switch (b.type) {
    case 'note': return note(b.html);
    case 'links': return linksBlock(b);
    case 'prompt': return promptBlock(b);
    case 'tasks': return tasksBlock(b);
    case 'more': return moreBlock(b);
    case 'check': return checkBlock(b);
    case 'mood': return moodResult();
    case 'seat': return b.mon ? note('🔢 연수 때는 사이트가 사람마다 겹치지 않는 번호를 나눠 줬어요(학년 1 · 반 1 · 번호 ○).') : null;
    case 'qrmaker': return note('📱 연수 사이트에서는 학생 주소를 붙여 넣으면 짝이 찍을 QR이 바로 만들어졌어요. 휴대폰으로 찍게 하려면 크롬 주소창의 「QR 코드 만들기」를 써도 돼요.');
    default: return null;   // post·wall·survey: 연수 시간에만
  }
}

// ---------- 그리기 ----------
const count = (type, f) => STEPS.reduce((n, s) => n + s.blocks.filter((b) => b.type === type).reduce((k, b) => k + f(b), 0), 0);
const stats = [['🧩', `${STEPS.length}가지`, '실습'], ['🤖', '2개', 'Gemini로 만드는 앱'], ['✅', `${count('tasks', (b) => b.items.length)}개`, '따라 하는 할 일'], ['📋', `${count('prompt', () => 1)}개`, '복사해서 쓰는 글']];
$('stats').append(...stats.map(([e, n, l]) => el('div', { class: 'stat' }, el('span', { class: 'e' }, e), el('b', {}, n), el('span', {}, l))));
$('toc').append(el('div', { class: 'toc-part', style: `--c:${COLOR}` }, el('b', {}, '실습 순서'),
  el('div', { class: 'toc-row' }, STEPS.map((s, i) => el('a', { href: '#s-' + s.id }, `${i + 1}. ${s.short}`)))));
$('toc').append(el('div', { class: 'toc-part', style: '--c:#00a363' }, el('b', {}, '도움'),
  el('div', { class: 'toc-row' }, el('a', { href: '#trouble' }, '막힐 때 이렇게'))));
$('trouble-body').append(el('div', { class: 'tbl' }, el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, '이럴 때'), el('th', {}, '이렇게'))),
  el('tbody', {}, TROUBLE.map(([a, b]) => el('tr', {}, el('td', {}, a), el('td', {}, b)))))));
STEPS.forEach((s, i) => {
  $('steps').append(el('section', { class: 'card step', id: 's-' + s.id, style: `--c:${COLOR}` },
    el('div', { class: 'step-head' }, el('span', { class: 'no' }, String(i + 1)), el('div', {}, el('div', { class: 'part' }, `${i + 1}단계`), el('h2', {}, s.title))),
    el('p', { class: 'goal' }, s.goal), s.blocks.map(blockNode)));
});
document.addEventListener('click', (e) => {
  const im = e.target.closest('img[data-zoom]'); const z = $('zoom');
  if (im) { z.querySelector('img').src = im.src; z.showModal(); } else if (e.target.closest('#zoom')) z.close();
});
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
