// 자동 생성(연수앱(Firebase)/tools/build_review.mjs) — 직접 고치지 말 것
// ---------- 성리중 12/3 연수: 수업 웹앱(앱스스크립트) ----------
const DEMO = 'https://script.google.com/macros/s/AKfycbwMkV2CtfQmvRKsL7u5pw2MdWKm3D1AWC29Ph3WqP4iwQ_T3qEWEXXO8I5-yZhaK_iO/exec';
const TEMPLATE_COPY = 'https://docs.google.com/spreadsheets/d/19AG24BVFs6Vr1cTt51pRtRnncJhsloA_OHYnP-81EWg/copy';
const SEAT_COPY = 'https://docs.google.com/spreadsheets/d/1IL_JVTXZDG_FOctMJKEY-gxsF-N89KhUvSvj53l3WqM/copy';   // 12/2: 자리배치 + 발표자 뽑기 공유용 시트
export const DEMO_URL = DEMO;
const NOTEBOOK = 'https://notebook.google.com';
const PADLET = '';   // 12/2 서부 연수 2부와 같은 실습 패들렛
const EXAM_PDF = '';   // 시험지 10명·20쪽(이름 없음)

export const PROMPTS = {
  act: `너는 수업용 웹앱 화면을 만드는 전문가야. 내 수업 활동의 입력 화면을 activity.html 파일 하나로 만들어줘.

[내 수업]
- 교과·학년: (예: 중학교 1학년 과학)
- 활동: (예: 오늘 실험 「물의 끓는점 측정」 결과 기록)
- 학생이 입력할 것: (예: 모둠 번호 고르기, 측정한 온도 3번, 그래프 모양 고르기, 알게 된 점 서술)

[꼭 지켜줘 — 이 파일은 이미 있는 앱 안에 끼워 넣어 써]
1. <html>, <head>, <body>, <form> 태그는 쓰지 마. 입력 칸 묶음과 <style> 만 써줘.
2. 입력 칸마다 name="한국어 칸 이름" 을 꼭 붙여줘. 이 이름이 구글 시트의 열 이름이 돼. 칸 이름은 서로 다르게.
3. 꼭 답해야 하는 칸에는 required 를 붙여줘.
4. 하나 고르기는 같은 name 의 라디오 묶음, 여러 개 고르기는 같은 name 의 체크박스 묶음으로.
5. 문항 하나는 <div class="q"> 로 감싸고, 문항 글은 <b> 로 써줘.
6. 제출 단추, 학급·번호·이름 칸, <script> 는 넣지 마. (앱에 이미 있어)
7. 꾸미기는 <style> 안에서만. 색은 var(--accent), var(--accent-soft), var(--line) 을 써도 돼.
8. 휴대폰(가로 360px)에서도 보기 좋게. 고르는 칸이 한 줄에 다 안 들어가면 다음 줄로 넘어가게(flex-wrap: wrap) 하고, 글자는 모두 한국어로.
9. 코드만 처음부터 끝까지 한 번에 써줘.`,
  padlet: `소스는 수업 패들렛을 마크다운으로 복사한 글이야. 「테셀레이션」 수업에 참여한 학생을 평가하려고 해.
1. 학번(다섯 자리)별로 표를 만들어 줘. (학번 | 올린 게시물 수 | 참여한 활동(섹션) | 배운 점·느낀 점 요약 | 평가 [상·중·하]와 근거)
2. 평가 기준: 상 = 세 가지 이상 활동에 올리고 배운 점을 구체적으로 씀 / 중 = 두 가지 활동에 올리거나 배운 점을 짧게 씀 / 하 = 그 밖
3. 글이 없고 사진만 있는 게시물은 「사진 확인」, 학번이 없거나 잘못 쓴 것은 「작성자 확인」으로 따로 모아 줘.
- 학생 이름은 쓰지 말고 학번만. 게시물에 없는 내용은 지어내지 마. 교사가 올린 자료와 댓글은 빼 줘.
- 학생이 많으니 먼저 1~3반(101xx~103xx)만 해 줘.`,
  roster: `10101김민준
10102이서윤
10104최서현
10105정시우
10106강하은
10107조하준
10108윤윤서
10109장지후
10110임채원
10111한준우`,
  rubric: `[채점기준] 중1 수학 논술형 (20점)
논술형1 (5점)
(1) 2점: 직선 AB와 CD 평행하다 1점 / 직선 AB와 CG 꼬인 위치에 있다 1점
(2) 3점: 민수의 주장 「옳지 않다」 1점 / AB와 CD는 만나지 않고 같은 평면에 있으므로 평행 1점 / AB와 CG는 만나지 않지만 같은 평면에 있지 않으므로 꼬인 위치 1점
논술형2 (5점)
(1) 2점: 빠진 조건 「두 직선 l, m이 평행하다」 1점 / 「l과 m이 평행하면 엇각의 크기는 같다」로 고침 1점
(2) 3점: 식과 근거(평행하면 엇각의 크기가 같으므로 2x+15=4x-25) 1점 / 계산 과정 1점 / x=20, 두 각의 크기 55도 1점
논술형3 (5점)
(1) 2점: 준호의 주장 「옳지 않다」 1점 / 두 변의 길이(6cm, 4cm)와 그 끼인각(45도)이 같으므로 SAS 합동 1점
(2) 3점: 「할 수 없다」 1점 / 추가할 조건(나머지 한 변 또는 끼인각이 같다) 1점 / 조건에 맞는 합동 조건(나머지 한 변이면 SSS, 끼인각이면 SAS) 1점
논술형4 (5점)
(1) 2점: 십일각형 1점 / 삼각형의 개수는 꼭짓점의 개수보다 2 작다 1점
(2) 3점: 근거(삼각형 9개이고 삼각형의 내각의 합은 180도) 1점 / 과정 180×9 1점 / 1620도 1점. 근거와 과정에 같은 식만 쓰면 하나만 인정
공통: 다른 올바른 풀이도 인정. 앞의 답이 틀렸어도 뒤의 과정이 맞으면 과정은 인정. 답만 쓰면 과정 점수는 없음`,
  grade: `소스의 [채점기준]으로 학생별 답안지(PDF 이름이 학번과 이름)를 채점해 줘. 답안은 손글씨야.
- 학생마다 표 한 줄: 학번 | 1-(1) | 1-(2) | 2-(1) | 2-(2) | 3-(1) | 3-(2) | 4-(1) | 4-(2) | 합계(20점)
- 표 아래에 학생별로 감점한 문항의 까닭을 학생이 쓴 글을 그대로 옮겨 한 줄씩
- 읽기 어려운 글씨, 기준에 딱 맞지 않는 답은 점수 옆에 「교사 확인」
- 학생이 쓰지 않은 풀이를 짐작해서 점수를 주지 마. 빈칸은 0점`,
  diary: `구글 시트에 붙은 Google Apps Script 로 학생이 매 수업 뒤에 쓰는 「교과 일기」 웹 앱을 만들어 줘.
나는 코딩을 모르는 교사야. 내가 그대로 붙여 넣기만 하면 되도록 완성된 코드를 줘.

[내 수업]
- 내 교과: (과학)

[나이스 교육정보 개방 포털 API — Code.gs 맨 위 상수로]
- 인증키 NEIS_KEY = '(나이스 포털에서 받은 내 인증키)'
- 시도교육청 코드 ATPT = 'E10', 학교 코드 SCHOOL = '7341092' (인천성리중학교)
- 중학교 시간표(한 주를 한 번에): https://open.neis.go.kr/hub/misTimetable?KEY=인증키&Type=json&pIndex=1&pSize=100&ATPT_OFCDC_SC_CODE=E10&SD_SCHUL_CODE=7341092&TI_FROM_YMD=20261130&TI_TO_YMD=20261204&GRADE=1&CLASS_NM=1
  결과는 json.misTimetable[1].row 배열이고, 한 줄마다 ALL_TI_YMD(날짜 yyyyMMdd), PERIO(교시), ITRT_CNTNT(과목 이름)가 있다.
- 학사일정(한 주): https://open.neis.go.kr/hub/SchoolSchedule?KEY=인증키&Type=json&ATPT_OFCDC_SC_CODE=E10&SD_SCHUL_CODE=7341092&AA_FROM_YMD=20261130&AA_TO_YMD=20261204
  결과는 json.SchoolSchedule[1].row 배열이고, AA_YMD(날짜), EVENT_NM(행사 이름)이 있다.
- 한 주는 그 날짜가 들어 있는 주의 월요일~금요일이다(한국 시간으로 계산).
- 자료가 없는 날(주말·방학·아직 안 올린 날)은 위 배열 대신 json.RESULT.CODE 가 "INFO-200" 으로 온다. 이때는 오류를 내지 말고 "이번 주 나이스 시간표가 없어요"로 처리한다.
- UrlFetchApp.fetch 에는 muteHttpExceptions: true 를 쓰고, 실패해도 앱이 멈추지 않게 try-catch 한다.
- 날짜는 Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyyMMdd') 로 만든다(한국 시간).
- 같은 주·학년·반 시간표는 CacheService 에 6시간 저장해 API 를 덜 부른다.
- 인증키는 서버(Code.gs)에만 둔다. 화면(index.html)에는 보내지 않는다.

[학생 화면]
- 학년·반·번호·이름을 적고 입장한다(다음에 열면 브라우저가 기억).
- 이번 주 우리 반 시간표를 나이스에서 한 번에 불러와 표(가로 월~금 · 세로 교시)로 보여 준다. 오늘 열은 표시하고, 학사일정이 있는 날은 요일 아래에 행사 이름을 쓴다. [◀ 지난주] [이번 주] [다음 주 ▶] 로 주를 바꾼다.
- 교과 고르기: 그 주 시간표에 나오는 과목 이름을 단추로 보여 준다. 처음에는 내 교과가 골라져 있다. 고른 교과의 칸만 색으로 강조하고 나머지 칸은 흐리게 한다.
- 일기 쓰기:
  1. 수업 고르기 — 고른 교과의 그 주 수업(예: 12/1(화) 6교시, 12/3(목) 3교시)을 단추로 보여 준다. 오늘 수업이 있으면 오늘 것이 저절로 골라진다. 그 주 시간표가 없으면 날짜와 1~7교시를 직접 고른다.
  2. 오늘 배운 것 (꼭 쓰기)
  3. 새로 알게 된 점이나 궁금한 점
  4. 이해도 1~5 (별 단추)
  5. 수업 기분 (이모지 5개 중 하나)
- 제출하면 시트에 날짜·교시·과목과 함께 저장되고 "제출했어요"가 보인다. 같은 학생이 같은 날짜·같은 교시에 다시 내면 앞의 일기를 고친다(줄이 새로 생기지 않게).
- 아래에 내가 쓴 지난 일기를 고른 교과만 날짜 순으로 보여 준다(최근 10개).

[교사 화면] (웹 앱 주소 끝에 ?page=teacher)
- 비밀번호를 넣어야 들어간다. 비밀번호는 Code.gs 맨 위 상수로 둔다.
- 날짜(그 날이 들어 있는 주를 봄, 기본 오늘)와 [◀ 지난주][다음 주 ▶], 학년·반을 고른다.
- 그 반의 주간 시간표 표를 보여 주고, 학생 화면처럼 교과 단추로 교과 하나를 고르면(기본 내 교과) 그 교과 칸만 강조하고 칸 안에 제출 수를 쓴다.
- 고른 교과의 그 주 수업마다(예: 「12/1(화) 6교시 과학 · 제출 3명」) 묶어서 일기 카드를 보여 준다: 번호 이름, 배운 것, 궁금한 점, 이해도, 기분. 묶음마다 아직 안 낸 학생도 쓴다([학생] 시트에 입장 기록이 있는 그 반 학생 중 그 수업 일기를 안 낸 학생).
- 위쪽에 고른 교과·그 주의 제출 수와 평균 이해도를 보여 준다.
- [궁금한 점만 보기] 단추로 궁금한 점만 모아 본다.
- 10초마다 저절로 새로 고친다.

[만드는 방법 — 꼭 지켜 줘]
- 파일은 두 개만: Code.gs 와 index.html. 학생 화면과 교사 화면은 index.html 하나에서 page 값으로 나눈다.
- 시트에 붙은 스크립트다. SpreadsheetApp.getActiveSpreadsheet() 를 쓰고, 필요한 시트(학생, 일기)는 없으면 코드가 만든다. 따로 실행할 함수(setup 등) 없이 웹 앱만 배포하면 바로 되게 한다.
- 시트에 쓸 때는 LockService 로 잠근다(여러 학생이 동시에 내도 사라지지 않게).
- 시트는 "2026-12-03"·"1-2"·"3" 같은 글을 날짜·숫자로 바꿔 버린다. 시트의 모든 칸은 일반 텍스트 서식(setNumberFormat('@'))으로 만들고, 쓸 때와 읽을 때 모두 String() 으로 바꾼다. 날짜는 'yyyy-MM-dd' 글자로 저장하고 비교한다.
- google.script.run 은 돌려주는 값에 Date 가 하나라도 있으면 화면에 null 을 준다. 서버가 화면에 돌려주는 값에는 Date 를 넣지 말고, 시간은 글자로 바꿔 준다.
- 화면과 서버는 google.script.run 으로 주고받는다. 바깥 라이브러리는 쓰지 않는다.
- 교사 비밀번호는 서버에서 확인한다(교사용 함수마다 비밀번호를 받아 확인).
- 휴대폰·태블릿·노트북에서 모두 보기 좋게, 글자는 크게.
- 끝에 붙여 넣는 순서와 배포 방법(배포 → 새 배포 → 웹 앱 → 실행: 나 → 액세스: 모든 사용자)을 짧게 알려 줘.

Code.gs 와 index.html 을 각각 코드 블록 하나로, 생략 없이 끝까지 보여 줘.`,
  quiz: `구글 시트에 붙은 Google Apps Script 로 수업용 실시간 퀴즈 웹 앱을 만들어 줘.
나는 코딩을 모르는 교사야. 내가 그대로 붙여 넣기만 하면 되도록 완성된 코드를 줘.

[내 수업]
- 교과·학년: (중학교 1학년 과학)
- 주제: (물질의 상태 변화)

[활동 5개 — 위 주제로 문제를 직접 만들어 줘]
1. OX 문제
2. 선 긋기 문제 (왼쪽 4개와 오른쪽 4개를 짝 짓기. 왼쪽 칸을 누르고 오른쪽 칸을 누르면 두 칸 사이에 실제 선(SVG)이 그려진다. 다시 누르면 연결을 바꾼다)
3. 선다형 문제 (보기 4개 중 하나 고르기)
4. 서답형 문제 (짧은 글 쓰기)
5. 그림 그리기 (캔버스에 펜으로 그리기, 색 3가지·지우개·모두 지우기)

[학생 화면]
- 학년·반·번호·이름을 적고 입장한다.
- 교사가 지금 보여 주는 문제만 보인다. 교사가 문제를 넘기면 학생 화면도 3초 안에 저절로 그 문제로 바뀐다. 교사가 아직 시작하지 않았으면 "선생님이 시작할 때까지 기다려요"를 보여 준다.
- 답을 내면 시트에 저장되고 "제출했어요"가 보인다. 같은 문제에 다시 내면 앞의 답을 고친다(줄이 새로 생기지 않게).

[교사 화면] (웹 앱 주소 끝에 ?page=teacher)
- 비밀번호를 넣어야 들어간다. 비밀번호는 Code.gs 맨 위 상수로 둔다.
- 문제 1~5 단추와 [이전]·[다음] 단추로 학생 화면을 바꾼다.
- 지금 문제에 대해 학생별 답을 3초마다 새로 불러와 카드로 보여 준다: 학년-반-번호 이름, 답, 정답이면 초록·오답이면 빨강, 아직 안 낸 학생은 회색. 그림 문제는 작은 그림으로 보여 준다.
- 위쪽에 제출 수 / 입장한 학생 수, 정답률을 보여 준다.
- 학년·반을 골라 그 반 학생만 볼 수 있다(여러 반을 가르치므로).
- [모든 답 지우기] 단추(확인 후 지움).
- [모든 화면 공통] 학생 화면·교사 화면(비밀번호 넣기 전 포함) 어디서나 맨 아래 가운데에 단추 모양 링크 「🌐 다른 주소용 index.html 받기」를 늘 보이게 둔다(<a id="outsideLink" target="_blank">, 화면을 바꿔도 사라지지 않게 body 맨 끝에 하나만). 페이지가 열리자마자 google.script.run.withSuccessHandler(function(u){ document.getElementById('outsideLink').href = u + '?page=download'; }).getAppUrl() 로 주소를 채운다. 이 링크는 빼지 말 것.

[만드는 방법 — 꼭 지켜 줘]
- 파일은 두 개만: Code.gs 와 index.html. 학생 화면과 교사 화면은 index.html 하나에서 page 값으로 나눈다.
- 시트에 붙은 스크립트다. SpreadsheetApp.getActiveSpreadsheet() 를 쓰고, 필요한 시트(학생, 응답)는 없으면 코드가 만든다. 따로 실행할 함수(setup 등) 없이 웹 앱만 배포하면 바로 되게 한다.
- 지금 문제 번호는 CacheService 와 PropertiesService 에 두고, 학생이 3초마다 물어볼 때는 시트를 읽지 않게 해서 빠르게 한다.
- 시트에 쓸 때는 LockService 로 잠근다(여러 학생이 동시에 내도 답이 사라지지 않게).
- 그림은 캔버스를 가로 320px 안팎으로 줄여 JPEG(품질 0.6)로 바꾸어 저장한다. 한 칸에 50,000자를 넘지 않게 하고, 넘으면 더 줄인다.
- 시트는 "2"·"3-2" 같은 글을 숫자·날짜로 바꿔 버린다. 응답 시트의 답 칸은 일반 텍스트 서식(setNumberFormat('@'))으로 만들고, 쓸 때와 읽을 때 모두 String() 으로 바꾼다. 화면에서도 답을 String() 으로 다룬다.
- google.script.run 은 돌려주는 값에 Date 가 하나라도 있으면 화면에 null 을 준다. 서버가 화면에 돌려주는 값에는 Date 를 넣지 말고, 시간은 글자로 바꿔 준다.
- 화면과 서버는 google.script.run 으로 주고받는다. 바깥 라이브러리는 쓰지 않는다.
- 교사 비밀번호는 서버에서 확인한다(교사용 함수마다 비밀번호를 받아 확인).
- 휴대폰·태블릿·노트북에서 모두 보기 좋게, 글자는 크게.
- doGet 의 맨 첫 줄은 꼭 이 한 줄로 한다: if (e && e.parameter && e.parameter.page === 'download') return outsideDownload_();
- Code.gs 맨 끝에 아래 [다른 주소로 열기 코드]를 한 글자도 바꾸지 말고 그대로 붙인다. doPost·getAppUrl 은 따로 만들지 않는다.
- 서버 안에서만 쓰는 함수(시트 만들기 등)는 이름 끝에 _ 를 붙이고, 화면에서 부르는 함수는 _ 없이 짓는다.
- 화면에 필요한 값(page 등)은 doGet 에서 템플릿으로 넣고, index.html 에서 window.location 으로 주소를 읽지 않는다.
- 끝에 붙여 넣는 순서와 배포 방법(배포 → 새 배포 → 웹 앱 → 실행: 나 → 액세스: 모든 사용자)을 짧게 알려 줘. 마지막에 "구글 화면이 잘 안 열리면: 화면 맨 아래 「다른 주소용 index.html 받기」로 받은 파일을 Netlify Drop(app.netlify.com/drop)에 올리고, 학생은 그 주소, 교사는 그 주소 끝에 ?page=teacher" 를 한 줄 덧붙여 줘.

Code.gs 와 index.html 을 각각 코드 블록 하나로, 생략 없이 끝까지 보여 줘.

[다른 주소로 열기 코드] — Code.gs 맨 끝에 그대로
// ===== [다른 주소로 열기] 여기부터 끝까지 고치지 말고 그대로 =====
// 구글 화면이 잘 안 열릴 때(여러 구글 계정 등) 교사 화면의 [다른 주소용 index.html 받기]로 받은 파일을
// Netlify·GitHub 에 올리면 같은 앱이 열린다. 화면과 저장은 계속 이 스크립트와 시트가 맡는다.
var OUTSIDE_EXEC_RE = /^https:\\/\\/script\\.google\\.com\\/(a\\/macros\\/[\\w.-]+\\/|macros\\/)s\\/[\\w-]+\\/exec$/;
function getAppUrl() { return ScriptApp.getService().getUrl(); }
function doPost(e) {
  var out;
  try {
    var q = JSON.parse(e.postData.contents), fn = String(q.fn || ''), args = q.args || [];
    if (fn === 'outsidePage_') out = { ok: true, v: outsidePage_(args[0], args[1]) };
    else if (!fn || /_$/.test(fn) || fn === 'doGet' || fn === 'doPost' || typeof globalThis[fn] !== 'function') throw new Error('쓸 수 없는 기능: ' + fn);
    else out = { ok: true, v: globalThis[fn].apply(null, args) };
  } catch (err) { out = { ok: false, err: String((err && err.message) || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
function outsidePage_(page, exec) {
  page = page === 'teacher' ? 'teacher' : 'student';
  if (!OUTSIDE_EXEC_RE.test(String(exec))) exec = getAppUrl();
  var html = doGet({ parameter: { page: page }, parameters: { page: [page] }, queryString: 'page=' + page }).getContent();
  var shim = '<script>(function(E,P){function mk(s,f,u){return new Proxy({},{get:function(_,k){' +
    'if(k==="withSuccessHandler")return function(h){return mk(h,f,u)};if(k==="withFailureHandler")return function(h){return mk(s,h,u)};' +
    'if(k==="withUserObject")return function(o){return mk(s,f,o)};' +
    'return function(){var a=[].slice.call(arguments);fetch(E,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn:k,args:a})})' +
    '.then(function(r){return r.json()}).then(function(d){if(d.ok){s&&s(d.v,u)}else if(f){f(new Error(d.err),u)}else{console.error(d.err)}})' +
    '.catch(function(){f&&f(new Error("인터넷 연결을 확인하고 다시 해 주세요."),u)})}}})}' +
    'window.google={script:{run:mk(),host:{close:function(){},setHeight:function(){},setWidth:function(){},origin:location.origin},' +
    'url:{getLocation:function(cb){cb({parameter:{page:P},parameters:{page:[P]},hash:""})}}}}})(' + JSON.stringify(exec) + ',' + JSON.stringify(page) + ');</script>';
  html = html.replace(/<base[^>]*>/i, '');
  return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + shim; }) : shim + html;
}
function outsideDownload_() {
  var exec = getAppUrl();
  var file = '<!DOCTYPE html>\\n<html lang="ko"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1"><title>수업 앱</title></head>\\n' +
    '<body style="font-family:sans-serif;padding:24px;color:#555"><p id="msg">불러오는 중…</p>\\n<script>\\n' +
    '// 이 주소의 앱스스크립트(구글 시트)가 화면을 보내 주고 답을 저장해요. 교사 화면은 주소 끝에 ?page=teacher\\n' +
    'var EXEC = ' + JSON.stringify(exec) + ';\\n' +
    'var PAGE = new URLSearchParams(location.search).get("page") === "teacher" ? "teacher" : "student";\\n' +
    'fetch(EXEC, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ fn: "outsidePage_", args: [PAGE, EXEC] }) })\\n' +
    '  .then(function (r) { return r.json(); })\\n' +
    '  .then(function (d) { if (!d.ok) throw new Error(d.err); document.open(); document.write(d.v); document.close(); })\\n' +
    '  .catch(function (e) { document.getElementById("msg").textContent = "화면을 못 불러왔어요. 새로 고침(F5) 해 주세요. (" + e.message + ")"; });\\n' +
    '</script></body></html>\\n';
  return ContentService.createTextOutput(file).downloadAsFile('index.html');
}
// ===== [다른 주소로 열기] 끝 =====`,
  quizfix: `앱을 써 보니 이런 문제가 있어. 고쳐 줘: (오류 메시지나 고칠 점을 그대로 붙여 넣기)
고친 파일(Code.gs 또는 index.html)을 생략 없이 처음부터 끝까지 다시 보여 줘. 앞에서 말한 [만드는 방법]의 규칙은 그대로 지켜 줘.`,
  fix: `방금 만든 activity.html 에서 이것만 고쳐줘: (고치고 싶은 점)
[꼭 지켜줘] 의 규칙과 다른 칸의 name 은 그대로 두고, 코드 전체를 다시 써줘.`,
};

const RAW = (t) => t + '\n[꼭 지켜줘] 의 규칙과 다른 칸의 name 은 그대로 두고, 코드 전체를 다시 써줘.';

export const STEPS = [
  { id: 'mood', tab: '출석·기분', part: 1, short: '출석·기분 체크', title: '출석 체크 & 오늘 기분', goal: '이름을 넣고 들어오면 출석이에요. 오늘 기분을 골라 주세요. 이름은 강사 화면에만 보여요.', blocks: [{ type: 'mood' }] },
  { id: 'monitor', tab: '화면 모니터링', part: 1, short: '노트북 화면 모니터링', title: '노트북 화면 실시간 모니터링 — 내 화면 보내기', goal: '학생이 되어 내 노트북 화면을 강사 노트북으로 보내 봐요. 보내는 동안에는 화면 전체가 강사에게 보이고, 전송 중지를 누르면 바로 멈춰요.',
    blocks: [
      { type: 'seat', mon: true },
      { type: 'links', items: [{ label: '학생 프로그램 (윈도우)', url: 'https://github.com/j33333376-ops/screen-monitor/releases/latest/download/screen-monitor-student.exe', emoji: '1f4bb' }, { label: '안드로이드 태블릿', url: 'https://github.com/j33333376-ops/screen-monitor/releases/latest/download/screen-monitor-student.apk', emoji: '1f4f1' }, { label: '안내 페이지 (우리 반에서 쓰기)', url: '/monitor', emoji: '1f4c4' }] },
      { type: 'tasks', items: [
        { id: 'close', text: '나이스·메신저·메일처럼 <b>보이면 안 되는 창을 닫았어요</b>' },
        { id: 'run', text: '<b>학생 프로그램</b>을 받아 실행했어요', hint: '파란 「Windows의 PC 보호」 창이 나오면 <b>추가 정보 → 실행</b>을 눌러요. 브라우저가 내려받기를 막으면 「유지」를 골라요. 학교 보안 프로그램이 막으면 짝과 함께 봐요.' },
        { id: 'fill', text: '앞 화면의 <b>Wi-Fi</b>에 연결하고 <b>서버 주소·수업 코드</b>, 위의 <b>내 번호</b>와 이름을 적었어요', hint: '학년·반·번호가 다른 사람과 겹치면 들어갈 수 없어요. 위에 나온 그대로 적어요.', img: [{ src: 'm02_connect', cap: '앞 화면의 주소·수업 코드(그림은 예시)' }, { src: 'm03_student', cap: '같은 값을 적고 전송 시작' }] },
        { id: 'send', text: '<b>전송 시작</b> → 「전송 중」을 보고, 앞 화면에서 <b>내 화면</b>을 찾았어요', hint: '연결이 안 되면 같은 Wi-Fi인지, 주소와 코드가 맞는지 다시 봐요.', img: [{ src: 'm01_grid', cap: '교사 화면: 모두의 화면이 한눈에' }] },
        { id: 'call', text: '<b>선생님 호출</b>을 눌러 앞 화면에서 내 칸이 주황 테두리가 되는 것을 봤어요', img: [{ src: 'm04_sending', cap: '호출하는 중 · 선생님 메시지' }] },
        { id: 'stop', text: '강사가 말하면 <b>전송 중지</b> → 작업 표시줄 오른쪽 끝 아이콘을 <b>오른쪽 단추로 눌러 종료</b>했어요', hint: '창의 ✕만 누르면 꺼지지 않고 작업 표시줄에 남아요.' }] },
      { type: 'check', id: 'monrule', q: '우리 반에서 쓰려면 가장 먼저 할 일은?', options: ['학생 몰래 켜서 평소 모습을 본다', '화면을 본다는 것과 저장 여부를 학생에게 알린다', '서버 주소를 학급 누리집에 올린다'], answer: 1,
        ok: '✓ 맞아요! 언제·왜 보는지, 저장하는지 알리고 시작해요. 저장한다면 동의와 보관 기간도 정해요.', no: '학생의 화면도 개인정보예요. 언제·왜 보는지, 저장하는지 먼저 알리고 시작해요.' }] },
  { id: 'seat', tab: '자리배치·체크리스트', part: 1, short: '자리배치·체크리스트', title: '자리배치 · 체크리스트 — 써 보고, 사본으로 내 것 만들기', goal: '앱스스크립트로 만든 교사용 프로그램이에요. 먼저 가상 학생으로 랜덤 배치·발표자 뽑기·👍 체크리스트를 써 보고, 사본을 만들어 내 구글 계정에 배포해요.',
    blocks: [
      { type: 'links', items: [{ label: '자리배치 프로그램 열기 (체험)', url: '/seat', emoji: '1fa91' }] },
      { type: 'tasks', items: [
        { id: 'cls', text: '<b>1학년 → 반</b>을 고르고 <b>🖼️ 사진 보기</b>를 켰어요' },
        { id: 'rand', text: '<b>⚡ 랜덤 배치</b>를 누르고, 자리를 끌어서 두 학생을 바꿨어요', hint: '자리에 있는 자물쇠를 누르면 그 자리는 랜덤 배치 때 움직이지 않아요(앞자리가 필요한 학생 고정).', img: [{ src: 'c20_seat_random', cap: '⚡ 랜덤 배치 → 끌어서 바꾸기' }] },
        { id: 'draw', text: '<b>🎤 발표자 뽑기 → 🎲 뽑기</b>를 세 번 눌렀어요 — 한 번 뽑힌 학생은 다시 나오지 않아요', hint: '뽑힌 학생의 자리에 보라색 테두리가 생겨요. 「↺ 다시 시작」을 누르거나 반을 바꾸면 처음부터 다시 뽑아요.', img: [{ src: 'c21_seat_draw', cap: '🎤 발표자 뽑기 → 🎲 뽑기' }] },
        { id: 'praise', text: '발표한 학생 옆 <b>👍</b>를 눌러 「발표를 잘함」을 기록했어요 — 창을 닫으면 자리 테두리가 초록색이에요', hint: '자리에 있는 학생을 누르면 체크리스트로 다른 항목도 기록하고, 「관찰기록」에서 누적 점수를 봐요.', img: [{ src: 'c22_seat_praise', cap: '👍 → 초록 테두리' }] }] },
      { type: 'note', html: '🧩 <b>써 봤으면, 내 것으로 만들어요</b> — 코드는 한 글자도 안 고쳐요. 사본 만들기 → 웹 앱 배포 → 승인, 세 가지만 하면 내 자리배치 프로그램이 생겨요. (그림은 다른 시트지만 누르는 곳은 같아요)' },
      { type: 'links', items: [{ label: '자리배치 시트 사본 만들기 (내 구글 계정)', url: SEAT_COPY, emoji: '1f4c4' }] },
      { type: 'tasks', items: [
        { id: 'copy', text: '위 단추 → <b>[사본 만들기]</b> 를 눌렀어요', hint: '내 구글 계정으로 로그인한 크롬에서 눌러요. 「첨부된 Apps Script 파일 및 기능도 복사됩니다」가 정상이에요. 학교·기관 계정에서 막히면 개인 구글 계정으로 해 보세요.', img: [{ src: 'c01_copy', cap: '[사본 만들기]' }] },
        { id: 'script', text: '메뉴 <b>확장 프로그램 → Apps Script</b> 를 열었어요', hint: '「현재 파일을 열 수 없습니다」가 나오면 크롬에 구글 계정이 여러 개 로그인된 경우예요. <b>script.google.com</b> 에서 오른쪽 위 계정을 바꾼 뒤 프로젝트를 열어요.', img: [{ src: 'c03_ext', cap: '확장 프로그램 → Apps Script' }] },
        { id: 'deploy', text: '<b>배포 → 새 배포</b> → <b>웹 앱 · 실행: 나 · 액세스: 모든 사용자</b> → <b>배포</b>', hint: '종류가 비어 있으면 톱니(⚙) → 웹 앱. 실행·액세스는 미리 정해 두어서 보통 그대로 골라져 있어요.', img: [{ src: 'c10_deploy_menu', cap: '배포 → 새 배포' }, { src: 'c11_deploy_me', cap: '웹 앱 · 실행: 나' }, { src: 'c12_deploy_all', cap: '액세스: 모든 사용자 → 배포' }] },
        { id: 'auth', text: '<b>액세스 승인</b> → 내 계정 → <b>고급</b> → <b>(안전하지 않음)으로 이동</b> → <b>모두 선택 · 허용</b>', hint: '내가 만든 사본이라 「확인되지 않은 앱」이 나와요. 이 앱은 학생 사진을 읽고 저장해서 드라이브 권한도 물어봐요. 고르는 칸이 나오면 모두 체크해야 사진이 보여요. 창이 안 보이면 주소창 오른쪽 팝업 차단을 풀어요.', img: [{ src: 'c15_approve', cap: '액세스 승인 → 내 계정 → 고급 → 이동 → 허용' }] },
        { id: 'open', text: '<b>웹 앱 URL</b>을 새 탭에 열어 <b>1학년 → 반</b>을 고르니 자리가 나왔어요', img: [{ src: 'c17_deploy_done', cap: '웹 앱 URL [복사]' }] },
        { id: 'draw2', text: '<b>🎤 발표자 뽑기</b>로 한 명을 뽑아 <b>👍</b> → 내 시트 <b>[학생관찰기록]</b> 탭에 한 줄이 생겼어요' },
        { id: 'item', optional: true, text: '(해 보고 싶으면) 시트 <b>[체크리스트표]</b> 맨 아래에 항목과 점수를 한 줄 쓰고, 앱에서 반을 다시 고르니 새 항목이 나왔어요', hint: '「발표를 잘함」의 점수를 바꾸면 👍 점수도 바뀌어요. 이 항목 이름은 그대로 두세요.' }] },
      { type: 'check', id: 'seatwho', q: '우리 반 실제 명렬표를 넣어 쓸 때 꼭 해야 할 일은?', options: ['웹 앱 주소를 학급 단톡방에 올린다', '액세스를 「나만」으로 바꿔 새 버전으로 배포한다', '시트를 링크 공개로 바꾼다'], answer: 1,
        ok: '✓ 맞아요! 이 앱은 교사용이라 비밀번호가 없어요. 실제 이름을 넣을 때는 「배포 관리 → 연필 → 새 버전 · 액세스: 나만」으로 바꿔요.', no: '이 앱은 교사용이라 비밀번호가 없어서 주소를 아는 사람은 누구나 이름과 기록을 볼 수 있어요. 「배포 관리 → 연필 → 새 버전 · 액세스: 나만」으로 바꿔요.' },
      { type: 'note', html: '💡 오늘은 들어 있는 <b>가상 학생</b>으로 해 봐요. 우리 반에 쓸 때는 <b>[학생명렬표]</b> 를 바꾸고(사진url은 비워도 돼요) 꼭 <b>액세스: 나만</b>으로 배포하세요. 이 앱은 내가 쓰는 <b>교사용</b>, 다음에 만들 앱은 학생이 답을 내는 <b>수업용</b>이에요.' }] },
  { id: 'server', tab: '수업서버앱 체험', part: 1, short: '수업 서버 앱 체험', title: '수업 서버 앱 체험하기 — 수학 단원 콘텐츠 체험관', goal: '올해 중1 수학 수업에서 실제로 쓴 앱이에요. 학생이 되어 콘텐츠를 풀면, 누가 지금 무엇을 하는지 · 정답 · 점수가 강사 현황판(앞 화면)에 실시간으로 모여요.',
    blocks: [
      { type: 'seat', mon: true },
      { type: 'links', items: [{ label: '수학 단원 콘텐츠 체험관 열기 (han.gl/수학4단원)', url: 'https://math-learning-log.web.app/', emoji: '1f4d0' }] },
      { type: 'tasks', items: [
        { id: 'open', text: '위 단추로 체험관을 열고, 콘텐츠 카드 하나를 골라 열었어요' },
        { id: 'num', text: '콘텐츠가 묻는 <b>번호</b>에 위 「내 번호」의 <b>번호</b>를 넣었어요', hint: '이 앱은 번호만 받아요(이름·계정 없음). 다른 선생님과 겹치지 않게 번호를 나눠 드려요.' },
        { id: 'solve', text: '활동을 풀어 보니 앞 화면 현황판에서 <b>내 칸</b>에 지금 하는 콘텐츠 · 정답 · 점수가 쌓였어요' },
        { id: 'tab', text: '다른 탭에 잠깐 갔다 오니 내 칸 색이 바뀌었어요', hint: '현황판 색: 초록 = 화면 보는 중 · 주황 = 다른 탭 · 빨강 = 90초 신호 없음 · 회색 = 들어오지 않음' },
        { id: 'more', optional: true, text: '(해 보고 싶으면) 다른 콘텐츠도 열어 봤어요 — 현황판의 내 칸 콘텐츠 이름이 따라 바뀌어요' }] },
      { type: 'note', html: '🔁 <b>어떻게 돌아갈까?</b> 📱 학생 화면(콘텐츠) ─기록 보내기→ 🗄️ 수업 서버(기록 모으기) ←읽기─ 🧑‍🏫 교사 현황판<br>· 기록은 교사가 현황판에서 <b>[수업 시작]</b>을 누른 동안에만 쌓여요. · 학생은 로그인 없이 번호만 넣어요.<br>· 다음 단계에서는 이런 서버를 <b>구글 시트 + 앱스스크립트</b>로 직접 만들어요.' },
      { type: 'check', id: 'srvwhen', q: '학생 기록이 현황판에 쌓이는 때는?', options: ['콘텐츠를 열기만 하면 언제나', '선생님이 현황판에서 [수업 시작]을 누른 동안만', '학생이 저장 단추를 누를 때만'], answer: 1,
        ok: '✓ 맞아요! 수업 시간에만 기록해요. 쉬는 시간이나 집에서 연 것은 쌓이지 않아요.', no: '선생님이 [수업 시작]을 누른 동안에만 쌓여요. 수업 밖에서 연 것은 버려요.' }] },
  { id: 'quiz', tab: 'Gemini 퀴즈 앱', part: 1, short: 'Gemini로 퀴즈 앱', title: 'Gemini로 실시간 퀴즈 앱 만들기 — OX · 선 긋기 · 선다형 · 서답형 · 그림', goal: '프롬프트 하나로 Gemini가 코드 두 개(Code.gs · index.html)를 만들어 줘요. 새 시트에 붙여 넣고 배포하면, 교사가 문제를 넘길 때 학생 화면이 따라오는 퀴즈 앱이 생겨요.',
    blocks: [
      { type: 'links', items: [{ label: 'Gemini 열기', url: 'https://gemini.google.com', emoji: '1f4bb' }, { label: '새 구글 시트', url: 'https://sheets.new', emoji: '1f4c4' }, { label: 'Netlify Drop', url: 'https://app.netlify.com/drop', emoji: '1f310' }] },
      { type: 'prompt', title: '1. 복사 → 괄호 두 곳(교과·학년, 주제)만 바꿔 Gemini 에 보내기', key: 'quiz' },
      { type: 'tasks', items: [
        { id: 'ask', text: '괄호 두 곳을 내 수업으로 바꿔 Gemini(<b>4 Hydrogen</b>)에 보냈어요 — 1~2분 뒤 코드 상자 두 개(Code.gs · index.html)가 나와요', hint: '빠른 모델은 기능을 빠뜨릴 때가 있어요. 모델 단추에서 Hydrogen 을 골라요.', img: [{ src: 's18_gemini_model', cap: '모델 단추 → 4 Hydrogen' }] },
        { id: 'sheet', text: '위 <b>새 구글 시트</b> 단추로 빈 시트를 열고 → 메뉴 <b>확장 프로그램 → Apps Script</b>', hint: '시트 이름은 아무거나(예: 12/3 퀴즈). 「현재 파일을 열 수 없습니다」가 나오면 크롬에 구글 계정이 여러 개 로그인된 경우예요. script.google.com 에서 오른쪽 위 계정을 바꿔요.', img: [{ src: 'c03_ext', cap: '확장 프로그램 → Apps Script' }] },
        { id: 'code', text: '<b>Code.gs</b> 안의 글을 <kbd>Ctrl</kbd>+<kbd>A</kbd> 로 지우고 → Gemini 의 <b>Code.gs</b> 코드 붙여 넣기 → 💾 저장(<kbd>Ctrl</kbd>+<kbd>S</kbd>)', hint: 'Gemini 코드 상자 오른쪽 위 복사 단추를 써요. 맨 위에 있는 <b>교사 비밀번호</b>(예: 1234)를 기억해요.' },
        { id: 'html', text: '왼쪽 <b>파일 옆 ＋ → HTML</b> → 이름 <b>index</b> → 안의 글을 지우고 <b>index.html</b> 코드 붙여 넣기 → 💾 저장', hint: '이름은 소문자 <b>index</b> 만 쓰면 .html 은 저절로 붙어요. 이름 칸이 바로 안 떠서 <b>「제목 없음.html」</b>로 생기면, 파일 옆 <b>⋮ → 이름 변경하기</b>로 index 로 바꿔요. Index 나 index.html.html 이면 화면이 안 나와요.' },
        { id: 'deploy', text: '<b>배포 → 새 배포 → ⚙ 웹 앱 · 실행: 나 · 액세스: <u>모든 사용자</u>(바꾸기!) → 배포</b> → 액세스 승인 → 내 계정 → <b>고급 → 이동 → 허용</b>', hint: '새 시트라서 <b>액세스가 「나만」</b>으로 골라져 있어요. 꼭 <b>「모든 사용자」</b>로 바꿔요(안 바꾸면 짝이 열 때 구글 로그인·권한 요청이 나와요). 종류가 비어 있으면 톱니(⚙) → 웹 앱. 「확인되지 않은 앱」에서 고급이 없거나 막히면 학교 계정 대신 개인 구글 계정으로 해요.', img: [{ src: 'c10_deploy_menu', cap: '배포 → 새 배포' }, { src: 'c12_deploy_all', cap: '액세스: 모든 사용자 → 배포' }, { src: 'c15_approve', cap: '액세스 승인 → 고급 → 이동 → 허용' }] },
        { id: 'teacher', text: '<b>웹 앱 URL</b>을 복사해 새 탭에 열고, 주소 끝에 <b>?page=teacher</b> 를 붙여 비밀번호로 <b>교사 화면</b>에 들어갔어요', hint: '…/exec?page=teacher 처럼 붙여요. 비밀번호는 Code.gs 맨 위에 있어요.' },
        { id: 'pair', text: '아래 칸에 <b>학생 주소</b>(…/exec)를 붙여 QR을 만들고, <b>짝이 휴대폰으로 찍어</b> 학생으로 입장 → 내가 문제를 넘기면 짝 화면이 따라왔어요', hint: '짝은 학년·반·번호·이름을 아무렇게나 적어도 돼요. 문제를 넘기고 3초쯤 기다려요.' },
        { id: 'card', text: '짝이 답을 내니 내 교사 화면 카드가 <b>초록(정답) · 빨강(오답)</b>으로 바뀌고, 5번 <b>그림</b>이 작게 보였어요' },
        { id: 'outside', optional: true, text: '(구글 화면이 잘 안 열릴 때) 앱 화면 맨 아래 <b>🌐 다른 주소용 index.html 받기</b> → 받은 index.html 을 새 폴더에 넣어(이름이 index (1).html 처럼 바뀌었으면 <b>index.html</b> 로 고치기) <b>Netlify Drop</b>에 폴더째 끌어다 놓기 → 나온 주소가 학생 주소, 끝에 <b>?page=teacher</b> 를 붙이면 교사 화면', hint: 'Netlify 에 올리는 것은 화면을 여는 파일 하나뿐이에요. 화면과 저장은 그대로 내 시트·앱스스크립트가 맡아서, 학생 답은 똑같이 내 시트에 쌓이고 교사 화면에도 보여요. 링크가 안 보이거나 화면이 안 열리면 시크릿 창에서 웹 앱 주소 끝에 <b>?page=download</b> 를 붙여 열어도 같은 파일이 받아져요.' },
        { id: 'sheetsee', optional: true, text: '(해 보고 싶으면) 시트로 돌아가 저절로 생긴 <b>[학생] · [응답]</b> 탭에 답이 쌓인 것을 봤어요' }] },
      { type: 'qrmaker' },
      { type: 'prompt', title: '2. 안 되거나 고치고 싶을 때 (같은 Gemini 대화에)', key: 'quizfix', small: true },
      { type: 'note', html: '🔁 고친 코드를 붙여 넣은 뒤에는 꼭 <b>배포 → 배포 관리 → ✏️(연필) → 버전: 새 버전 → 배포</b>. 저장만 하면 학생 화면은 그대로예요. 「새 배포」를 누르면 주소가 바뀌어요.<br>🖍️ 화면에 오류가 나오면 그 글을 그대로 복사해 2번 프롬프트 괄호에 붙여요.<br>🌐 구글 화면이 「현재 파일을 열 수 없습니다」로 안 열리면(크롬에 구글 계정 여러 개): 시크릿 창으로 열거나, 교사 화면에서 받은 index.html 을 <b>내 Netlify</b>에 올려 그 주소로 열어요. 다른 주소는 구글 로그인을 쓰지 않아서 계정 문제가 없어요. 코드를 고쳐 새 버전으로 배포해도 다른 주소는 다시 올리지 않아도 돼요(「새 배포」로 주소가 바뀔 때만 다시).' },
      { type: 'check', id: 'quizsync', q: '교사가 문제를 넘기면 학생 화면은 어떻게 따라올까요?', options: ['교사가 학생 기기를 원격으로 조종해서', '학생 화면이 3초마다 서버에 「지금 몇 번 문제?」를 물어봐서', '구글 시트가 학생 휴대폰에 알림을 보내서'], answer: 1,
        ok: '✓ 맞아요! 학생 화면이 3초마다 앱스스크립트에 물어봐요. 그래서 넘기고 나서 조금 기다려야 해요.', no: '학생 화면이 3초마다 앱스스크립트에 「지금 몇 번?」을 물어봐요. 그래서 넘기고 나서 1~3초 뒤에 바뀌어요.' }] },
  // 12/3 사용자: 나이스 교육정보 개방 포털 API로 우리 반 오늘 시간표를 불러오는 교과 일기 앱(프롬프트는 연수 폴더 「Gemini 프롬프트(교과 일기앱 나이스).txt」)
  { id: 'diary', tab: '나이스 교과 일기', part: 1, short: '나이스 API 교과 일기', title: '나이스 API로 교과 일기 앱 만들기 — 우리 반 주간 시간표에서 교과 골라 보기', goal: '나이스 교육정보 개방 포털의 주간 시간표·학사일정을 앱스스크립트가 불러와요. 교과를 하나 고르면 그 교과 수업만 강조되고, 학생은 그 수업을 골라 일기를 쓰고, 교사는 수업별로 모아 봐요. 만드는 순서는 앞 단계 퀴즈 앱과 같아요.',
    blocks: [
      { type: 'links', items: [{ label: 'Gemini 열기', url: 'https://gemini.google.com', emoji: '1f4bb' }, { label: '새 구글 시트', url: 'https://sheets.new', emoji: '1f4c4' }, { label: '나이스 교육정보 개방 포털', url: 'https://open.neis.go.kr', emoji: '1f50d' }] },
      { type: 'prompt', title: '1. 복사 → 괄호 한 곳(내 교과)만 바꿔 Gemini 에 보내기', key: 'diary' },
      { type: 'tasks', items: [
        { id: 'ask', text: '괄호(내 교과)를 바꿔 Gemini(<b>4 Hydrogen</b>)에 보냈어요 — 코드 상자 두 개(Code.gs · index.html)가 나와요', hint: '인증키·학교 코드(인천성리중)는 프롬프트에 이미 들어 있어요. 다른 학교에서 쓰려면 나이스 포털에서 내 인증키를 받고 학교 코드를 바꿔요.' },
        { id: 'sheet', text: '<b>새 구글 시트</b> → <b>확장 프로그램 → Apps Script</b> → <b>Code.gs</b> 에 붙여 넣기 → <b>＋ → HTML → index</b> 에 붙여 넣기 → 💾 저장', hint: '퀴즈 앱 때와 같아요. HTML 파일 이름이 「제목 없음」이면 ⋮ → 이름 변경하기로 index 로 바꿔요.' },
        { id: 'deploy', text: '<b>배포 → 새 배포 → ⚙ 웹 앱 · 실행: 나 · 액세스: <u>모든 사용자</u>(바꾸기!) → 배포</b> → 액세스 승인 → 고급 → 이동 → 허용', hint: '이번엔 권한 창에 <b>「외부 서비스에 연결」</b>이 더 있어요. 나이스 API 를 부르는 권한이라 허용해야 시간표가 나와요.' },
        { id: 'student', text: '웹 앱 URL 을 열고 내 반(예: 1학년 1반)으로 입장 → <b>이번 주 시간표</b>(월~금)가 나이스에서 불러와졌어요', hint: '「나이스 시간표가 없어요」가 나오면 그 반 시간표가 아직 안 올라간 주예요. 날짜·교시를 직접 골라 써도 돼요. ◀ ▶ 로 지난주·다음 주도 봐요.' },
        { id: 'subj', text: '<b>교과 단추</b>를 다른 과목으로 바꿔 보니 그 교과 칸만 강조됐어요 — 다시 내 교과로 돌려 놓았어요' },
        { id: 'write', text: '내 교과 <b>이번 주 수업</b> 하나를 골라 <b>배운 것 · 궁금한 점 · 이해도</b>를 써서 냈어요', hint: '오늘 내 교과 수업이 있으면 저절로 골라져요.' },
        { id: 'teacher', text: '주소 끝에 <b>?page=teacher</b> → 비밀번호 → 반·교과를 고르니 그 교과의 <b>수업별</b> 일기 카드와 <b>아직 안 낸 학생</b>이 나왔어요' },
        { id: 'pair', optional: true, text: '(해 보고 싶으면) 아래 칸에 학생 주소를 넣어 QR을 만들고, 짝이 다른 반으로 들어와 일기를 써 줬어요' }] },
      { type: 'qrmaker' },
      { type: 'prompt', title: '2. 안 되거나 고치고 싶을 때 (같은 Gemini 대화에)', key: 'quizfix', small: true },
      { type: 'note', html: '🔑 <b>나이스 인증키</b>: 오늘은 강사 인증키를 함께 써요. 내 수업에 쓸 때는 나이스 교육정보 개방 포털 → 인증키 신청(무료)으로 <b>내 키</b>를 받아 Code.gs 맨 위만 바꿔요. 학교 코드는 포털의 「학교기본정보」에서 찾아요.<br>🔁 코드를 고친 뒤에는 <b>배포 관리 → ✏️ → 새 버전</b>.' }] },
  { id: 'padlet', tab: '패들렛 평가', part: 1, short: '패들렛 마크다운 → 평가', title: '패들렛을 마크다운으로 내보내서 평가하기', goal: '학생 게시물이 모인 패들렛을 통째로 글로 복사해 Gemini 노트북에 넣고, 학생별 참여와 배움을 정리해요.',
    blocks: [
      { type: 'links', items: [{ label: '실습 패들렛 열기', url: PADLET, emoji: '1f4dd' }, { label: 'Gemini 노트북 열기', url: NOTEBOOK, emoji: '1f4d3' }] },
      { type: 'tasks', items: [
        { id: 'copy', text: '패들렛 오른쪽 위 <b>공유</b> → 맨 아래 고급의 <b>페이지를 마크다운으로 복사</b>', hint: '로그인하지 않아도 돼요. 이 패들렛은 게시물이 361개라 복사에 몇 초 걸려요. 사진은 주소로만 들어가고, 글·이름·게시 시간이 들어가요.' },
        { id: 'paste', text: 'Gemini 노트북 <b>새 노트북</b> → 소스 추가 → <b>복사된 텍스트</b>에 붙여 넣었어요', hint: '메모장에 붙여 <b>패들렛.md</b>로 저장해 올려도 돼요(파일 형식: 모든 파일).' },
        { id: 'run', text: '아래 <b>평가 프롬프트</b>를 보내 <b>학번별 표</b>를 받았어요' },
        { id: 'check', text: '표에서 <b>두 사람 이상</b>을 골라 패들렛의 실제 글·사진과 견줘 봤어요', hint: 'AI는 사진을 보지 못하고 글만 읽어요. 학번을 다르게 쓴 게시물(오타·이름만 쓴 것)은 다른 사람으로 셀 수 있어요.' }] },
      { type: 'prompt', title: '패들렛 평가 프롬프트', key: 'padlet', small: true },
      { type: 'note', html: '🔒 이 패들렛에는 <b>학생 이름</b>이 있어요. 오늘 실습에만 쓰고, 끝나면 복사한 글과 노트북을 지워요. 평가 점수는 선생님이 실제 작품을 보고 정해요.' }] },
  { id: 'eval', tab: '논서술형 평가', part: 1, short: '시험지 나누기 → 노트북 채점', title: '논서술형 평가하기: 시험지를 학생별로 나누고 노트북으로 채점', goal: '한꺼번에 스캔한 시험지를 학생별 PDF로 나누고, 채점기준과 함께 Gemini 노트북에 넣어 채점 초안을 받아요. 최종 점수는 선생님이 정해요.',
    blocks: [
      { type: 'links', items: [{ label: '시험지 PDF 받기 (10명 · 20쪽)', url: EXAM_PDF, emoji: '1f4c4' }] },
      { type: 'links', items: [{ label: 'PDF 분할앱 열기', url: 'https://han.gl/PDF', emoji: '1f504' }, { label: 'Gemini 노트북 열기', url: NOTEBOOK, emoji: '1f4d3' }] },
      { type: 'tasks', items: [
        { id: 'get', text: '<b>시험지 PDF</b>(10명 · 20쪽, 이름 없음)를 받았어요' },
        { id: 'split', text: '<b>분할앱</b> → 왼쪽 <b>📝 논서술형 분할</b> → 시험지 PDF를 올리고 <b>1명당 2쪽</b>', hint: '파일은 내 컴퓨터 안에서만 처리돼요.' },
        { id: 'names', text: '아래 <b>명렬표를 복사</b>해 분할앱 화면에서 <b>Ctrl+V</b> → <b>학생별 분할 및 ZIP 다운로드</b> → 압축 풀기', hint: '빈 곳을 한 번 누르고 붙여 넣으면 10칸이 저절로 채워져요. 명렬표 이름은 지어낸 것이에요.' },
        { id: 'src', text: 'Gemini 노트북 <b>새 노트북</b>에 학생별 PDF <b>10개</b>를 올리고, 아래 <b>채점기준</b>은 <b>복사된 텍스트</b>로 넣었어요', hint: '시간이 없으면 두세 명만 올려도 돼요.' },
        { id: 'run', text: '아래 <b>채점 프롬프트</b>로 채점 초안 표를 받았어요' },
        { id: 'teacher', text: '<b>답안지 원본</b>과 견주어 손글씨를 잘못 읽은 곳, 「교사 확인」 답안을 <b>직접 다시 봤어요</b>', hint: '손글씨가 흐리거나 그림·지운 자국이 있으면 AI가 다르게 읽을 수 있어요. 학생이 안 쓴 풀이를 짐작해 점수를 주지 않았는지도 봐요.' }] },
      { type: 'prompt', title: '① 명렬표 (분할앱에 붙여 넣기)', key: 'roster', small: true, done: '✓ 복사했어요 · 분할앱에서 Ctrl+V' },
      { type: 'prompt', title: '② 채점기준 (노트북 소스로 넣기)', key: 'rubric', small: true, done: '✓ 복사했어요 · 노트북 소스 「복사된 텍스트」에 Ctrl+V' },
      { type: 'prompt', title: '③ 채점 프롬프트', key: 'grade', small: true },
      { type: 'note', html: '🔒 실제 답안은 <b>이름 칸을 잘라 내고</b>(분할앱 「영역 자르기」) 번호만 써요. 학교 계정과 개인정보 지침을 지켜요. 이 시험지도 실습이 끝나면 지워요.' }] },
];
export const PARTS = { 1: '' };

export const MOODS = [
  { label: '아주 좋아요!', emoji: '1f604', color: '#3db271', emotions: ['신남', '기대됨', '행복함', '자신감', '호기심', '뿌듯함', '편안함', '감사함'] },
  { label: '좋아요!', emoji: '1f642', color: '#84cc16', emotions: ['기대됨', '편안함', '호기심', '즐거움', '차분함', '설렘', '만족함', '집중됨'] },
  { label: '괜찮아요!', emoji: '1f610', color: '#eab308', emotions: ['그냥 그럼', '피곤함', '졸림', '차분함', '궁금함', '살짝 긴장', '배고픔', '멍함'] },
  { label: '조금 힘들어요', emoji: '1f61f', color: '#f97316', emotions: ['피곤함', '걱정됨', '스트레스', '긴장됨', '지루함', '답답함', '졸림', '바쁨'] },
  { label: '기분이 안 좋아요', emoji: '1f622', color: '#e7464c', emotions: ['속상함', '지침', '화남', '불안함', '외로움', '아픔', '우울함', '짜증남'] },
];
