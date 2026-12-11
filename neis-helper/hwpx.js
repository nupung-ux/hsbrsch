// 스쿨마스터 연간시간표(hwpx) 읽기 — 학교 통합 시간 관리 프로그램(timetable.html)의 parseHwpx와 같은 코드
const DAYS = ['월','화','수','목','금'];
const pad = n => String(n).padStart(2,'0');
const addDays = (iso, n) => { const d = new Date(iso+'T00:00:00'); d.setDate(d.getDate()+n); return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; };
const slotKey = (date, p) => `${date}_${p}`;
const isGray = hex => { if(!hex||hex==='none') return false; const m=hex.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i); if(!m) return false; const [r,g,b]=[1,2,3].map(i=>parseInt(m[i],16)); return Math.abs(r-g)<8 && Math.abs(g-b)<8 && r<0xF5; };
const isColor = hex => hex && hex!=='none' && !isGray(hex);
const NS = { hp:'http://www.hancom.co.kr/hwpml/2011/paragraph', hh:'http://www.hancom.co.kr/hwpml/2011/head', hc:'http://www.hancom.co.kr/hwpml/2011/core' };
async function parseHwpx(file) {
  const zip = await JSZip.loadAsync(file);
  const xml = async n => new DOMParser().parseFromString(await zip.file(n).async('string'), 'application/xml');
  const head = await xml('Contents/header.xml');
  const charPr = {};
  for (const c of head.getElementsByTagNameNS(NS.hh, 'charPr')) {
    const u = c.getElementsByTagNameNS(NS.hh, 'underline')[0];
    charPr[c.getAttribute('id')] = { color: c.getAttribute('textColor'), ul: u ? u.getAttribute('type') : null };
  }
  const fills = {};
  for (const b of head.getElementsByTagNameNS(NS.hh, 'borderFill')) {
    const wb = b.getElementsByTagNameNS(NS.hc, 'winBrush')[0];
    fills[b.getAttribute('id')] = wb ? wb.getAttribute('faceColor') : null;
  }
  const secNames = Object.keys(zip.files).filter(n => /^Contents\/section\d+\.xml$/.test(n)).sort();
  const results = [];
  for (const sn of secNames) {
    const sec = await xml(sn);
    for (const tbl of sec.getElementsByTagNameNS(NS.hp, 'tbl')) {
      if (Number(tbl.getAttribute('rowCnt')) < 10) continue;
      const cells = new Map();
      for (const tc of tbl.getElementsByTagNameNS(NS.hp, 'tc')) {
        const a = tc.getElementsByTagNameNS(NS.hp, 'cellAddr')[0], sp = tc.getElementsByTagNameNS(NS.hp, 'cellSpan')[0];
        const r = Number(a.getAttribute('rowAddr')), c = Number(a.getAttribute('colAddr'));
        const runs = [];
        for (const run of tc.getElementsByTagNameNS(NS.hp, 'run')) {
          const t = Array.from(run.getElementsByTagNameNS(NS.hp, 't')).map(x => x.textContent || '').join('').trim();
          if (t) runs.push({ t, ...(charPr[run.getAttribute('charPrIDRef')] || {}) });
        }
        cells.set(`${r},${c}`, { r, c, runs, bg: fills[tc.getAttribute('borderFillIDRef')] || null, cs: Number(sp.getAttribute('colSpan')) });
      }
      const get = (r, c) => cells.get(`${r},${c}`);
      const text = cell => cell ? cell.runs.map(x => x.t).join('') : '';
      const title = text(get(1,0));
      const yearM = title.match(/(\d{4})학년도/); const semM = title.match(/([12])학기/);
      if (!yearM || !semM) continue;
      const year = Number(yearM[1]), sem = Number(semM[1]);
      let classId = null;
      for (const cell of cells.values()) if (cell.r===1 && cell.c>0) { const m = text(cell).match(/(\d)학년\s*(\d+)반/); if (m) classId = `${m[1]}-${m[2]}`; }
      const dayCols = []; // {from,to,day}
      for (const cell of cells.values()) if (cell.r===2 && DAYS.includes(text(cell)) && cell.cs>=5) dayCols.push({ from: cell.c, to: cell.c+cell.cs, day: DAYS.indexOf(text(cell)) });
      const col2slot = {};
      let noteCol = null;
      for (const cell of cells.values()) {
        if (cell.r===3 && /^\d$/.test(text(cell))) { const d = dayCols.find(x => x.from<=cell.c && cell.c<x.to); if (d) for (let k=cell.c;k<cell.c+cell.cs;k++) col2slot[k] = { d: d.day, p: Number(text(cell)) }; }
        if (cell.r===2 && text(cell).replace(/\s/g,'')==='비고') noteCol = cell.c;
      }
      const weeks = []; const grid = {}; let r = 4;
      while (get(r,0) && /^\d+$/.test(text(get(r,0)))) {
        const no = Number(text(get(r,0))); const label = text(get(r,1));
        const m = label.match(/(\d{1,2})\.(\d{1,2})/);
        let start = null;
        if (m) { let y = year; const mo = Number(m[1]); if (sem===2 && mo<=2) y = year+1; start = `${y}-${pad(mo)}-${pad(m[2])}`; const dow = new Date(start+'T00:00:00').getDay(); start = addDays(start, dow===0 ? 1 : 1-dow); }
        const note = noteCol!=null ? text(get(r,noteCol)) : '';
        weeks.push({ no, label, start, note });
        for (const cell of cells.values()) {
          if (cell.r!==r || !(cell.c in col2slot) || !start) continue;
          const { d, p } = col2slot[cell.c];
          const t = cell.runs.map(x=>x.t).join('');
          const blue = cell.runs.some(x => x.ul && x.ul!=='NONE' && /4169E6/i.test(x.color||''));
          const redUl = cell.runs.some(x => x.ul && x.ul!=='NONE' && /FF0000/i.test(x.color||''));
          const kind = (isGray(cell.bg) || redUl) ? 'h' : (blue ? 'e' : 'n');
          grid[slotKey(addDays(start,d), p)] = { t, k: kind, bg: isColor(cell.bg) ? cell.bg : null };
        }
        r++;
      }
      const totals = {};
      const subjRow = get(r,0) && text(get(r,0))==='과목' ? r : null;
      if (subjRow!=null) { const names = [], nums = []; for (const cell of cells.values()) { if (cell.r===subjRow && cell.c>0) names.push([cell.c,text(cell)]); if (cell.r===subjRow+1 && cell.c>0) nums.push([cell.c,text(cell)]); } names.sort((a,b)=>a[0]-b[0]); nums.sort((a,b)=>a[0]-b[0]); names.forEach(([c,n],i)=>{ const v = nums.find(x=>x[0]===c); if (n && v && /^\d+$/.test(v[1])) totals[n]=Number(v[1]); }); }
      results.push({ year, sem, classId, weeks, grid, totals });
    }
  }
  return results;
}
