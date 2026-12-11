// 스쿨마스터 연간시간표(hwpx) → 나이스 시간표 입력 도우미 자료(neisTransfer)
// 담임 수업은 "과목(반 번호)"(도우미가 담임 이름으로 바꿈), 배경색 칸은 "과목(전담 이름)"으로 보낸다.
const NEIS_SUBJ = { 국:'국어', 수:'수학', 사:'사회', 도:'도덕', 과:'과학', 실:'실과', 체:'체육', 음:'음악', 미:'미술', 영:'영어', 바:'바른 생활', 슬:'슬기로운 생활', 즐:'즐거운 생활', 자:'자율·자치활동', 동:'동아리활동', 진:'진로활동', 봉:'봉사활동' };
const $ = id => document.getElementById(id);
const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const mondayOf = iso => addDays(iso, -((new Date(iso + 'T00:00:00').getDay() + 6) % 7));
const short = iso => `${+iso.slice(5, 7)}.${+iso.slice(8, 10)}`;
const textOn = hex => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8 & 255) * 587) + ((n & 255) * 114)) / 1000 > 140 ? '#1f3550' : '#fff'; };
let tables = [], cur = null, names = {}, subjNames = {};

chrome.storage.local.get('hwpxTeachers').then(v => { names = v.hwpxTeachers || {}; });
chrome.storage.local.get('hwpxSubjects').then(v => { subjNames = v.hwpxSubjects || {}; });
const subjOf = code => NEIS_SUBJ[code] || subjNames[code] || code;

$('drop').onclick = () => $('file').click();
$('file').onchange = e => { const fs = [...e.target.files]; e.target.value = ''; load(fs); };
for (const ev of ['dragenter', 'dragover']) $('drop').addEventListener(ev, e => { e.preventDefault(); $('drop').classList.add('over'); });
$('drop').addEventListener('dragleave', () => $('drop').classList.remove('over'));
$('drop').addEventListener('drop', e => { e.preventDefault(); $('drop').classList.remove('over'); load([...e.dataTransfer.files]); });

async function load(files) {
  const msg = $('fileMsg'); msg.className = 'hint';
  const hwpx = files.filter(f => /\.hwpx$/i.test(f.name));
  const other = files.filter(f => !/\.hwpx$/i.test(f.name));
  if (!hwpx.length) {
    msg.className = 'warn';
    msg.textContent = other.some(f => /\.hwp$/i.test(f.name)) ? 'hwp 파일은 읽을 수 없습니다. 한글에서 [다른 이름으로 저장] → 파일 형식 「HWPX 문서(*.hwpx)」로 저장해서 올려 주세요.'
      : other.some(f => /\.pdf$/i.test(f.name)) ? 'PDF는 전담 배경색을 정확히 읽을 수 없어 받지 않습니다. 한글에서 hwpx로 저장해서 올려 주세요.' : 'hwpx 파일만 올릴 수 있습니다.';
    return;
  }
  msg.textContent = '읽는 중…';
  tables = []; const bad = [];
  for (const f of hwpx) {
    try { const r = await parseHwpx(f); if (!r.length) bad.push(f.name); for (const t of r) tables.push({ ...t, file: f.name }); }
    catch (e) { console.error(e); bad.push(f.name); }
  }
  tables = tables.filter(t => t.classId).sort((a, b) => a.classId.localeCompare(b.classId, 'ko', { numeric: true }) || a.sem - b.sem);
  msg.textContent = `${hwpx.length}개 파일에서 시간표 ${tables.length}개를 읽었습니다.` + (bad.length ? ` 읽지 못한 파일: ${bad.join(', ')} (스쿨마스터 연간시간표가 맞는지 확인해 주세요)` : '') + (other.length ? ` hwpx가 아닌 파일 ${other.length}개는 건너뛰었습니다.` : '');
  if (bad.length && !tables.length) msg.className = 'warn';
  $('sDone').hidden = true;
  showTables();
}

function showTables() {
  $('sPick').hidden = !tables.length;
  const today = todayIso();
  const box = $('tables'); box.innerHTML = '';
  let pick = 0;
  tables.forEach((t, i) => { const st = t.weeks.find(w => w.start)?.start, en = addDays([...t.weeks].reverse().find(w => w.start)?.start || st, 4); if (st <= today && today <= en) pick = i; });
  tables.forEach((t, i) => {
    const [g, c] = t.classId.split('-'); const st = t.weeks.find(w => w.start)?.start, en = addDays([...t.weeks].reverse().find(w => w.start)?.start || st, 4);
    const l = document.createElement('label'); l.className = 'r';
    l.innerHTML = `<input type="radio" name="tbl" value="${i}" ${i === pick ? 'checked' : ''}> <span><b>${t.year}학년도 ${g}학년 ${c}반 ${t.sem}학기</b> <span class="hint">${short(st)} ~ ${short(en)} · ${t.weeks.length}주 · ${t.file}</span></span>`;
    l.querySelector('input').onchange = () => select(i);
    box.append(l);
  });
  if (tables.length) select(pick); else { $('sColor').hidden = $('sRange').hidden = true; }
}

function select(i) {
  cur = tables[i];
  const groups = {};
  for (const c of Object.values(cur.grid)) if (c.k !== 'h' && c.t && isColor(c.bg)) { const k = `${c.bg.toUpperCase()}|${c.t}`; groups[k] = (groups[k] || 0) + 1; }
  const tb = $('colors'); tb.innerHTML = '';
  const keys = Object.keys(groups).sort();
  $('sColor').hidden = false;
  if (!keys.length) tb.innerHTML = '<tr><td class="hint">배경색이 칠해진 칸이 없습니다. 모두 담임 수업으로 넣습니다. 전담 수업이 있다면 한글에서 그 칸에 배경색을 칠해 저장한 뒤 다시 올려 주세요.</td></tr>';
  for (const k of keys) {
    const [bg, t] = k.split('|');
    const tr = document.createElement('tr');
    tr.innerHTML = `<td style="width:60px"><span class="sw" style="background:${bg};color:${textOn(bg)}">${t}</span></td><td style="width:150px">${subjOf(t)} · ${groups[k]}칸</td><td><input type="text" placeholder="비우면 자동 (담임 아닌 선생님)"></td>`;
    const inp = tr.querySelector('input'); inp.value = names[k] || '';
    inp.oninput = () => { names[k] = inp.value.replace(/선생님|교사|\s/g, ''); if (!names[k]) delete names[k]; chrome.storage.local.set({ hwpxTeachers: names }); summary(); };
    tb.append(tr);
  }
  // 모르는 과목 글자 (예: A)
  const unknown = {}; for (const c of Object.values(cur.grid)) { const t = String(c.t || '').trim(); if (c.k !== 'h' && t && !NEIS_SUBJ[t]) unknown[t] = (unknown[t] || 0) + 1; }
  const cb = $('codes'); cb.innerHTML = ''; $('sCode').hidden = !Object.keys(unknown).length;
  for (const t of Object.keys(unknown).sort()) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td style="width:60px"><span class="sw" style="background:#eef2f7">${t}</span></td><td style="width:150px">${unknown[t]}칸</td><td><input type="text" placeholder="나이스 과목 이름"></td>`;
    const inp = tr.querySelector('input'); inp.value = subjNames[t] || '';
    inp.oninput = () => { const v = inp.value.trim(); if (v) subjNames[t] = v; else delete subjNames[t]; chrome.storage.local.set({ hwpxSubjects: subjNames }); summary(); };
    cb.append(tr);
  }
  const sel = $('weekSel'); const thisMon = mondayOf(todayIso()); const ws = cur.weeks.filter(w => w.start);
  sel.innerHTML = ws.map(w => `<option value="${w.start}">${w.no}주 · ${short(w.start)} ~ ${short(addDays(w.start, 4))}${w.start === thisMon ? ' (이번 주)' : ''}</option>`).join('');
  sel.value = (ws.find(w => w.start === thisMon) || ws.find(w => w.start >= todayIso()) || ws[0])?.start || '';
  $('sRange').hidden = false;
  summary();
}

function build() {
  const no = cur.classId.split('-')[1];
  const st = cur.weeks.find(w => w.start)?.start, en = addDays([...cur.weeks].reverse().find(w => w.start)?.start || st, 4);
  const mode = document.querySelector('input[name=range]:checked').value;
  const ws = $('weekSel').value;
  const from = mode === 'week' ? ws : mode === 'now' ? (mondayOf(todayIso()) > st ? mondayOf(todayIso()) : st) : st;
  const to = mode === 'week' ? addDays(ws, 4) : en;
  const lessons = [], keep = []; let spec = 0;
  for (const [key, c] of Object.entries(cur.grid)) {
    const [date, ps] = key.split('_'); const p = Number(ps);
    if (date < from || date > to || !(p >= 1 && p <= 8)) continue;
    if (c.k === 'h') { keep.push(`${date}|${p}`); continue; }
    const code = String(c.t || '').trim(); if (!code) continue;
    const subject = subjOf(code);
    const who = isColor(c.bg) ? (names[`${c.bg.toUpperCase()}|${code}`] || '') : '';
    const isSpec = isColor(c.bg);
    if (isSpec) spec++;
    lessons.push({ date, period: p, subject, short: code.charAt(0), menuLabel: `${subject}(${who || (isSpec ? '전담' : no)})` });
  }
  lessons.sort((a, b) => a.date.localeCompare(b.date) || a.period - b.period);
  return { lessons, keep, from, to, spec, st, en };
}

function summary() {
  if (!cur) return;
  const all = (() => { const r = document.querySelector('input[name=range][value=all]'); return r; })();
  const b = build();
  const st = b.st, en = b.en;
  $('rAll').textContent = `${short(st)} ~ ${short(en)}`;
  const now = mondayOf(todayIso()); const nowOk = now <= en;
  document.querySelector('input[name=range][value=now]').disabled = !nowOk;
  $('rNow').textContent = nowOk ? `${short(now > st ? now : st)} ~ ${short(en)}` : '(이미 끝난 학기)';
  $('summary').innerHTML = b.lessons.length ? `보낼 내용: <b>${b.lessons.length}칸</b> (담임 ${b.lessons.length - b.spec} · 전담 ${b.spec}) · ${short(b.from)} ~ ${short(b.to)}` : '<span class="warn">보낼 칸이 없습니다.</span>';
  $('send').disabled = !b.lessons.length;
}
for (const r of document.querySelectorAll('input[name=range]')) r.onchange = summary;
$('weekSel').onchange = () => { document.querySelector('input[name=range][value=week]').checked = true; summary(); };

$('send').onclick = async () => {
  const b = build(); const [g, c] = cur.classId.split('-').map(Number);
  const payload = { schema: 'school-planner-neis-v1', school: `${cur.year}학년도 연간시간표`, grade: g, classNumber: c, startDate: b.from, endDate: b.to,
    lessons: b.lessons, keep: b.keep, expiresAt: new Date(Date.now() + 2 * 3600 * 1000).toISOString() };
  try {
    await chrome.storage.local.set({ neisTransfer: payload, neisProgress: 0 });
    $('sendMsg').textContent = ''; $('sDone').hidden = false; $('sDone').scrollIntoView({ behavior: 'smooth' });
  } catch (e) { $('sendMsg').textContent = '저장하지 못했습니다: ' + (e.message || e); }
};
$('again').onclick = () => { $('sDone').hidden = true; window.scrollTo({ top: 0, behavior: 'smooth' }); };
