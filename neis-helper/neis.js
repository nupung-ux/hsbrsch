// 학교 통합 시간 관리 · 나이스 시간표 입력 도우미
// 원본: 「시간표 프로그램 나이스 시간표 입력 도우미」 v1.0.34 (인천). 나이스 화면을 다루는 부분은 원본 그대로이고, 아래만 고쳤습니다.
//  - 학교 통합 시간 관리 프로그램(timetable.html)에서 보낸 자료를 받음
//  - 같은 과목인데 교사만 바뀐 칸(담임 체육 → 전담 체육)도 알아채도록, 이 PC에서 넣은 메뉴를 기록해 두고 비교
//  - 과목 이름이 나이스 메뉴와 조금 달라도(자율 → 자율·자치활동) 앞 글자로 찾아 하나면 그것으로, 여럿이면 물어봄
//  - 경기 나이스처럼 [주차·비고] 표와 [시간표 칸] 표가 나뉜 화면: 같은 높이의 다른 표에서 요일 머리글 아래 칸을 찾음(1.2.2)
//  - 프로그램에서 휴업·행사로 표시한 칸은 '나이스에만 있는 칸'으로 보지 않음(지우지 않음)
// 시간표 프로그램 나이스 시간표 입력 도우미 v1.0.10
// 1.0.33: 시간표 프로그램이 "과목(반 번호)"로 보내면 담임 이름으로 넣음 — 패널에 담임 이름 칸(비우면 나이스 메뉴에서 가장 많이 나오는 교사 이름을 자동으로 씀)
// 1.0.32: 같은 과목에 교사 메뉴가 여럿인데 시간표 프로그램 이름이 안 맞으면(예: 영어(1)) 패널에서 골라 달라고 묻고, 고른 것을 기억
// 1.0.31: 메뉴 이름이 정확히 안 맞을 때(예: "사회(1)") 같은 과목 메뉴가 하나뿐이면 그것으로 입력, 여러 개면 멈추고 알림
// 1.0.30: 패널을 평소엔 숨김 — 학기별 시간표 관리 화면에서만 오른쪽 아래 작은 버튼으로 보이고 눌러야 펼쳐짐(– 로 접기)
// 1.0.29: 한 번만 훑고 저장 (칸마다 넣자마자 확인하므로 끝난 뒤 전체 재확인·두 번째 훑기 없앰)
// 1.0.28: 시간표 프로그램에서 새 자료를 보내면 패널이 저절로 바뀜, 입력·검증 시작 때마다 최신 자료를 다시 읽음
// 1.0.27: 나이스에만 있는 칸을 "수업삭제"(정확히 이 메뉴만)로 지우기, 방학·휴업·빨간 글씨 칸 보호, 같은 줄 칸이 밀리면 멈춤
// 1.0.26: 입력 시작에서도 다른 과목이 든 칸을 시간표 과목으로 바꿈(체크로 끄기 가능)
// 1.0.25: 검증·고치기 — 시간표와 다른 칸·빈칸·나이스에만 있는 칸을 보여 주고, 확인 후 "틀린 칸 고치기"로 덮어씀(나이스에만 있는 칸은 알려만 줌)
// 1.0.24: 진단에 저장 버튼·확인 창 정보 추가
// 1.0.23: 나이스 팝업 뒤에 깔린 원래 화면의 같은 시간표를 잘못 읽던 문제 수정(맨 앞 창의 표·버튼만 사용)
// 1.0.22: 휴업일로 칸이 합쳐진 주에서 넓은 합쳐진 칸을 월요일 칸으로 잘못 집던 문제 수정, 저장 뒤 실제 저장됐는지("수정됨" 표시 사라짐) 확인
// 1.0.21: 시간표 프로그램 실제 사이트(incheon-class-event-planner) 연동, "나이스 현재 입력 상태 확인" 버튼(진행 번호 대신 실제 칸을 보고 몇 칸 들어 있는지·첫 빈칸 표시)
// 1.0.20: 진행 번호를 믿지 않고 항상 처음부터 훑음(새로고침으로 사라진 칸도 다시 넣음), 끝나면 전체 최종 확인 → 빠진 칸 다시 넣기 → 모두 맞을 때만 저장
// 1.0.19: 칸을 넣은 뒤 표가 다시 그려지며 다음 칸이 아래 주차 줄로 들어가던 문제 수정(누르기 직전·확인 때마다 날짜로 칸을 새로 찾음, 다른 줄에 들어가면 멈춤), 다 넣으면 저장
// 1.0.18: 진단 결과 반영 — 나이스(eXBuilder) 표는 한 주가 칸 52개짜리 줄 하나 → 주차 칸 뒤에서 (요일×8+교시-1)번째 칸에 입력
// 1.0.17: 표 위에 투명 층이 덮여 있어도 "가려짐"으로 오판하지 않게, 진단 복사 버튼 추가
// 1.0.16: 찾은 주차 줄이 표 아래 가장자리(가로 스크롤바)에 반쯤 가려지면 줄이 온전히 보일 때까지 조금 더 이동
// 1.0.15: 나이스 표 칸이 td가 아닌 div여도 집도록 (그 자리의 "한 칸 크기" 요소를 고름), 실패 단계 안내
// 1.0.14: 패널에 버전 표시, 표가 자체 스크롤바면 마우스 휠로 위·아래·옆 이동, 다른 요일 칸(토요휴업일 등)을 집지 않게 검사
// 1.0.13: 주차 번호·요일 번호를 쓰지 않고, 왼쪽 주차 칸의 날짜 범위로 줄을 찾고 날짜의 요일(월~토) 머리글 아래 교시 칸에 입력
//         메뉴 이름의 "선생님"은 떼고 비교 (과학(원종찬 선생님) = 과학(원종찬))
// 1.0.12: 스크롤 직후 왼쪽 주차 칸과 오른쪽 시간표 칸이 덜 맞춰진 상태에서 한 줄 아래 칸을 집던 문제 → 화면이 멈출 때까지 기다리고 두 번 확인
// 1.0.11: 칸에 들어갈 글자를 메뉴 이름 "과목(교사)"의 첫 글자로 판단 (자율·자치활동(이승훈) → 자)
// 1.0.10: 나이스 표는 과목 첫 글자(국·수·자…)만 보여 주므로, 첫 글자로도 "이미 들어감"을 확인
// 1.0.8 대비 수정
//  - 메뉴 찾기: 오른쪽 클릭 뒤 "새로 나타난" 메뉴 안에서만 찾음 (이미 입력된 시간표 칸을 잘못 누르던 문제)
//  - 메뉴가 둘 이상이면 실제로 멈춤
//  - 클릭: pointerdown → mousedown → pointerup → mouseup → click 순서로 보냄 (오른쪽 클릭도 같은 방식 + contextmenu)
//  - 입력 확인: 표가 칸을 새로 그려도 칸을 다시 찾아 확인
//  - 하루 교시 수를 머리글에서 자동으로 셈 (6·7·8교시 모두)
//  - 가려진 열·주차: 가로 스크롤, 표 전체를 조금씩 내리며 찾기
//  - 날짜 표기 3.2 / 03.02 / 3/2 / 3월2일 모두 인식
//  - 빈칸 표시(-, ·)는 빈칸으로 봄
(() => {
  if (window.top !== window || document.getElementById("school-planner-neis-helper")) return;

  const PANEL_ID = "school-planner-neis-helper";
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const norm = x => String(x || "").replace(/\s+/g, "").replace(/[（）]/g, c => (c === "（" ? "(" : ")"));
  const isEmptyText = t => norm(t).replace(/[-–—·ㆍ. ​-‍﻿]/g, "") === "";
  const inPanel = e => !!e.closest?.("#" + PANEL_ID);
  const visible = e => {
    if (!e.isConnected) return false;
    const r = e.getBoundingClientRect(), s = e.ownerDocument.defaultView.getComputedStyle(e);
    return r.width > 0 && r.height > 0 && s.display !== "none" && s.visibility !== "hidden";
  };
  const docs = () => {
    const out = [document];
    for (let i = 0; i < out.length; i++)
      for (const frame of out[i].querySelectorAll("iframe,frame"))
        try { if (frame.contentDocument && !out.includes(frame.contentDocument)) out.push(frame.contentDocument); } catch {}
    return out;
  };
  const queryAll = selector => docs().flatMap(doc => [...doc.querySelectorAll(selector)]).filter(e => !inPanel(e));
  const waitAsync = async (fn, ms = 3500, step = 150) => {
    const t = Date.now();
    while (Date.now() - t < ms) { const x = await fn(); if (x) return x; await sleep(step); }
    return null;
  };
  const request = m => new Promise(resolve => {
    let done = false;
    const finish = v => { if (done) return; done = true; clearTimeout(timer); resolve(v); };
    const timer = setTimeout(() => finish({ error: "입력 도우미 응답 없음" }), 2500);
    try {
      chrome.runtime.sendMessage(m, v => { if (chrome.runtime.lastError) finish({ error: chrome.runtime.lastError.message }); else finish(v); });
    } catch (error) { finish({ error: String(error) }); }
  });

  // ── 진짜 마우스처럼 이벤트 보내기 ──
  function mouse(el, right = false) {
    const win = el.ownerDocument.defaultView, r = el.getBoundingClientRect();
    const opt = {
      bubbles: true, cancelable: true, composed: true, view: win,
      clientX: r.left + Math.min(8, r.width / 2), clientY: r.top + Math.min(8, r.height / 2),
      button: right ? 2 : 0, buttons: right ? 2 : 1, pointerId: 1, pointerType: "mouse", isPrimary: true
    };
    const P = win.PointerEvent || win.MouseEvent, M = win.MouseEvent;
    el.dispatchEvent(new P("pointerover", opt));
    el.dispatchEvent(new M("mouseover", opt));
    el.dispatchEvent(new P("pointerdown", opt));
    el.dispatchEvent(new M("mousedown", opt));
    el.dispatchEvent(new P("pointerup", { ...opt, buttons: 0 }));
    el.dispatchEvent(new M("mouseup", { ...opt, buttons: 0 }));
    if (right) el.dispatchEvent(new M("contextmenu", opt));
    else el.dispatchEvent(new M("click", { ...opt, buttons: 0 }));
  }
  function escape(doc) {
    for (const d of [doc, document]) {
      const o = { key: "Escape", code: "Escape", keyCode: 27, bubbles: true };
      d.dispatchEvent(new d.defaultView.KeyboardEvent("keydown", o));
      d.dispatchEvent(new d.defaultView.KeyboardEvent("keyup", o));
    }
  }

  // ── 패널 ──
  const panel = document.createElement("section");
  panel.id = PANEL_ID;
  panel.innerHTML = `<style>#${PANEL_ID}{position:fixed;right:18px;bottom:18px;z-index:2147483647;width:330px;padding:16px;border:2px solid #1769dc;border-radius:14px;background:#fff;color:#1f3550;box-shadow:0 16px 50px #102a4c55;font:14px/1.5 Arial,sans-serif}#${PANEL_ID} h2{font-size:17px;margin:0 0 7px}#${PANEL_ID} p{margin:5px 0}#${PANEL_ID} button{width:100%;margin-top:9px;padding:10px;border:0;border-radius:8px;background:#1769dc;color:#fff;font-weight:700}#${PANEL_ID} button[disabled]{opacity:.5}.spn-stop{background:#a73848!important}.spn-secondary{background:#eaf2fb!important;color:#1d548d!important}#${PANEL_ID} small{display:block;margin-top:8px;padding:8px;border-radius:7px;background:#f1f5f9}</style><button class="spn-fold" title="접기" style="position:absolute;right:10px;top:8px;width:auto!important;margin:0!important;padding:2px 9px!important;background:#eaf2fb!important;color:#1d548d!important;font-size:16px">–</button><h2>나이스 시간표 입력 <span style="font-size:12px;color:#5b7088">v${(()=>{try{return chrome.runtime.getManifest().version}catch{return "?"}})()}</span></h2><p class="spn-target">전달 자료 확인 중</p><p class="spn-status">‘학기별 시간표 관리’를 열어 주세요.</p><button class="spn-reload spn-secondary">새 반·기간 설정 불러오기</button><button class="spn-reset spn-secondary">나이스 검증 (시간표와 비교)</button><button class="spn-fix spn-stop" hidden>틀린 칸 고치기</button><label style="display:block;margin-top:9px;font-size:13px">담임 이름 <input class="spn-homeroom" placeholder="비우면 나이스 메뉴에서 자동으로 찾음" style="width:190px;padding:4px 6px;border:1px solid #b8c7d9;border-radius:6px"></label><div class="spn-homeroom-note" style="font-size:12px;color:#5b7088"></div><label style="display:block;margin-top:9px;font-size:13px"><input type="checkbox" class="spn-overwrite" checked> 다른 과목이 든 칸은 시간표 과목으로 바꾸기</label><label style="display:block;margin-top:4px;font-size:13px"><input type="checkbox" class="spn-autosave" checked> 다 넣으면 위쪽 ‘저장’까지 누르기</label><button class="spn-start" disabled>입력 시작</button><button class="spn-diag spn-secondary">진단 복사 (멈췄을 때 눌러서 Claude에게 붙여넣기)</button><button class="spn-stop" hidden>중지</button><small>학년도·학기·학년·반을 조회한 뒤 시작하세요. 늘 첫 칸부터 실제 나이스 칸을 보고, 빈칸은 채우고 다른 과목은 (체크 시) 시간표 과목으로 바꿉니다. 휴업일처럼 합쳐진 칸에서는 멈춥니다.</small>`;
  document.body.append(panel);
  // ── 평소엔 숨김: '학기별 시간표 관리' 화면에서만 작은 버튼으로 보이고, 눌러야 펼쳐짐 ──
  const pill = document.createElement("button");
  pill.id = PANEL_ID + "-pill";
  pill.textContent = "시간표 입력 도우미";
  pill.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:2147483647;padding:8px 14px;border:0;border-radius:999px;background:#1769dc;color:#fff;font:700 13px Arial,sans-serif;box-shadow:0 6px 18px #102a4c44;cursor:pointer";
  pill.hidden = true;
  document.body.append(pill);
  let open = false;
  const busy = () => !panel.querySelector(".spn-stop").hidden;
  function onTimetableScreen() {
    return docs().some(d => [...d.querySelectorAll(".cl-text,h1,h2,h3,span,div.cl-output")].some(e => {
      if (e.children.length > 2 || e.getBoundingClientRect().width <= 0) return false;
      const t = norm(e.textContent);
      return /학기별시간표관리$/.test(t) || /^학기별시간표관리/.test(t) || (t.length < 40 && /^\d+주차\(\d{4}\./.test(t)); // 제목 또는 주차 칸
    }));
  }
  function refreshVisibility() {
    const here = busy() || onTimetableScreen();
    if (!here) open = false;
    panel.style.display = here && open ? "" : "none";
    pill.hidden = !here || open;
  }
  pill.onclick = () => { open = true; refreshVisibility(); };
  panel.querySelector(".spn-fold").onclick = () => { if (!busy()) { open = false; refreshVisibility(); } };
  panel.style.display = "none";
  setInterval(refreshVisibility, 1500);
  const $ = s => panel.querySelector(s);
  const target = $(".spn-target"), status = $(".spn-status"), start = $(".spn-start"), stop = $(".spn-stop"), reload = $(".spn-reload"), reset = $(".spn-reset"), fix = $(".spn-fix"), diag = $(".spn-diag"), autoSave = $(".spn-autosave"), overwrite = $(".spn-overwrite"), homeroomInput = $(".spn-homeroom"), homeroomNote = $(".spn-homeroom-note");
  let payload, halt = false;
  const show = (x, bad = false) => { status.textContent = x; status.style.color = bad ? "#a21f36" : "#1f3550"; };

  // 화면 맨 앞 창에 있는 요소인지 (나이스 팝업 뒤에 깔린 원래 화면의 표는 제외)
  const gridOf = e => e?.closest?.(".cl-grid,[role=grid],table");
  function onTop(e) {
    if (!e?.isConnected) return false;
    const r = e.getBoundingClientRect(), d = e.ownerDocument, w = d.defaultView;
    const cx = Math.min(Math.max(r.left + Math.min(r.width / 2, 40), 1), w.innerWidth - 2), cy = r.top + r.height / 2;
    if (r.width <= 0 || r.height <= 0 || cy < 0 || cy > w.innerHeight) return false;
    const t = d.elementFromPoint(cx, cy); if (!t || inPanel(t)) return false;
    if (t === e || e.contains(t) || t.contains(e)) return true;
    const g = gridOf(e); return !!g && gridOf(t) === g; // 표 위 투명 층은 같은 표로 인정
  }
  // ── 주차 줄 찾기: 왼쪽 "18주차 (2026.12.14.~2026.12.20.)"의 날짜 범위로 찾음 (주차 번호는 안 씀) ──
  const DAY_NAMES = ["월", "화", "수", "목", "금", "토", "일"];
  const ymd = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const toNum = str => { const [y, m, d] = str.split("-").map(Number); return y * 10000 + m * 100 + d; };
  const weekdayOf = str => { const [y, m, d] = str.split("-").map(Number); return (new Date(y, m - 1, d).getDay() + 6) % 7; }; // 월=0 … 일=6
  const RANGE = /(\d+)주차\(?(\d{4})\.(\d{1,2})\.(\d{1,2})\.?~(\d{4})\.(\d{1,2})\.(\d{1,2})/;
  function weekLabels() {
    return queryAll("td,th,span,div,[role=rowheader]").filter(e => {
      if (!visible(e)) return false;
      const t = norm(e.textContent); if (!RANGE.test(t) || t.length > 40) return false;
      return ![...e.children].some(c => RANGE.test(norm(c.textContent))); // 가장 안쪽 것만
    }).filter(onTop).map(e => {
      const m = norm(e.textContent).match(RANGE);
      return { e, week: Number(m[1]), from: +m[2] * 10000 + +m[3] * 100 + +m[4], to: +m[5] * 10000 + +m[6] * 100 + +m[7] };
    });
  }
  function findRow(x) {
    const want = toNum(x.date), hit = weekLabels().find(l => l.from <= want && want <= l.to);
    if (!hit) return null;
    x._neisWeek = hit.week; x._label = hit.e;
    return hit.e.closest("tr,[role=row],.ag-row,.wj-row") || hit.e.parentElement;
  }
  function scrollBoxes() {
    return queryAll("div,section,tbody").filter(e => {
      if (e.scrollHeight <= e.clientHeight + 40) return false;
      const r = e.getBoundingClientRect(), s = e.ownerDocument.defaultView.getComputedStyle(e);
      return /(auto|scroll)/.test(s.overflowY) && r.width > 400 && r.height > 120 && RANGE.test(norm(e.textContent)) && weekLabels().some(l => e.contains(l.e));
    }).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight);
  }
  async function stable(read, ms = 2000) {
    let last = null, same = 0; const t = Date.now();
    while (Date.now() - t < ms) {
      await sleep(120);
      const v = Math.round(read());
      same = v === last ? same + 1 : 0; last = v;
      if (same >= 2) return true;
    }
    return false;
  }
  // 줄이 표 안에 "온전히" 보일 때까지 조금씩 이동 (아래 가로 스크롤바에 반쯤 가려진 줄은 칸을 못 집음)
  const scrollParent = e => { for (let p = e.parentElement; p; p = p.parentElement) {
    const st = p.ownerDocument.defaultView.getComputedStyle(p);
    if (p.scrollHeight > p.clientHeight + 5 && /(auto|scroll)/.test(st.overflowY)) return p; } return null; };
  async function settle(x) {
    for (let k = 0; k < 20; k++) {
      if (halt) return null;
      const row = findRow(x); if (!row) return null;
      const lab = x._label, doc = lab.ownerDocument, r = lab.getBoundingClientRect(), cx = r.left + Math.min(r.width / 2, 40);
      const g = gridOf(lab);
      const ok = r.height > 0 && [r.top + 3, r.top + r.height / 2, r.bottom - 3].every(y => {
        const t = doc.elementFromPoint(cx, y);
        return t && !inPanel(t) && (t === lab || lab.contains(t) || row.contains(t) || (!!g && gridOf(t) === g && !/scroll/i.test(String(t.className))));
      });
      if (ok) { if (x._status) show(x._status); return row; }
      const sc = scrollParent(row), br = sc ? sc.getBoundingClientRect() : { top: 0, bottom: doc.defaultView.innerHeight };
      const dir = (r.top + r.bottom) / 2 > (br.top + br.bottom) / 2 ? 1 : -1, amt = Math.max(30, r.height * 2);
      show(`${x.date}이 든 줄이 잘 보이도록 옮기는 중입니다.`);
      if (sc) {
        const before = sc.scrollTop; sc.scrollTop = before + dir * amt;
        sc.dispatchEvent(new doc.defaultView.Event("scroll", { bubbles: true }));
        if (sc.scrollTop !== before) { await stable(() => x._label?.getBoundingClientRect().top ?? 0, 900); continue; }
      }
      const win = doc.defaultView;
      lab.dispatchEvent(new win.WheelEvent("wheel", { bubbles: true, cancelable: true, view: win, deltaMode: 0,
        deltaY: dir * amt, clientX: cx, clientY: r.top + r.height / 2 }));
      await stable(() => (findRow(x), x._label?.getBoundingClientRect().top ?? 0), 900);
    }
    x._why = "그 주차 줄이 표 가장자리에 가려져 칸을 집을 수 없습니다. 표를 조금 내려 그 줄이 가운데 오게 한 뒤 이어 입력하기를 눌러 주세요.";
    return null;
  }
  async function rowFor(x) {
    let row = findRow(x);
    if (row) return settle(x);
    show(`${x.date}이 든 주로 이동하고 있습니다.`);
    const want = toNum(x.date);
    for (const box of scrollBoxes()) {
      const fire = () => box.dispatchEvent(new box.ownerDocument.defaultView.Event("scroll", { bubbles: true }));
      const step = Math.max(40, box.clientHeight * 0.6);
      // 보이는 주차 날짜와 비교해서 위/아래 방향으로 이동
      for (let k = 0; k < 120; k++) {
        if (halt) return null;
        const labels = weekLabels(); if (!labels.length) break;
        const min = Math.min(...labels.map(l => l.from)), max = Math.max(...labels.map(l => l.to));
        const before = box.scrollTop;
        if (want < min) box.scrollTop = Math.max(0, before - step);
        else if (want > max) box.scrollTop = before + step;
        else break; // 범위 안인데 못 찾음 → 해당 주가 나이스에 없음
        fire(); await stable(() => box.scrollTop, 800);
        if ((row = findRow(x))) return settle(x);
        if (box.scrollTop === before) break; // 끝까지 감
      }
    }
    // 나이스 표가 자체 스크롤바를 쓰면 scrollTop이 안 먹음 → 마우스 휠로 이동
    for (let k = 0; k < 150; k++) {
      if (halt) return null;
      const labels = weekLabels(); if (!labels.length) break;
      const min = Math.min(...labels.map(l => l.from)), max = Math.max(...labels.map(l => l.to));
      if (want >= min && want <= max) break;
      const t = labels[Math.floor(labels.length / 2)].e, r = t.getBoundingClientRect(), win = t.ownerDocument.defaultView;
      const firstTop = labels[0].e.getBoundingClientRect().top;
      t.dispatchEvent(new win.WheelEvent("wheel", { bubbles: true, cancelable: true, composed: true, view: win, deltaMode: 0,
        deltaY: (want < min ? -1 : 1) * Math.max(100, r.height * 3), clientX: r.left + 5, clientY: r.top + 5 }));
      await sleep(150);
      await stable(() => weekLabels()[0]?.e.getBoundingClientRect().top ?? 0, 800);
      if ((row = findRow(x))) return settle(x);
      const after = weekLabels();
      if (after.length && after[0].from === labels[0].from && after[0].e.getBoundingClientRect().top === firstTop) break; // 안 움직임
    }
    return null;
  }

  // ── 교시 칸 찾기: 날짜의 요일(월~일) 머리글 아래에서 교시 번호를 찾음 ──
  const CELL = "td,[role=gridcell],.ag-cell,.wj-cell";
  function dayHeader(root, rowRect, dayName) {
    return [...root.querySelectorAll("th,td,[role=columnheader],span,div")].filter(e => {
      if (inPanel(e) || !visible(e) || norm(e.textContent) !== dayName) return false;
      if ([...e.children].some(c => norm(c.textContent) === dayName)) return false;
      const r = e.getBoundingClientRect();
      return r.bottom <= rowRect.top + 4 && r.width > 80; // "월(月)" 열 머리글처럼 좁은 것은 제외
    }).sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom)[0] || null;
  }
  function periodSlot(root, rowRect, left, right, period) {
    const list = [...root.querySelectorAll("th,td,[role=columnheader],span,div")].filter(e => {
      if (inPanel(e) || !visible(e) || e.children.length || e.textContent.trim() !== String(period)) return false;
      const r = e.getBoundingClientRect(), cx = r.left + r.width / 2;
      return r.bottom <= rowRect.top + 4 && cx >= left - 2 && cx <= right + 2 && r.width < 140;
    }).sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom);
    const e = list[0]; if (!e) return null;
    const r = e.getBoundingClientRect(); return { e, x: r.left + r.width / 2 };
  }
  // 나이스(eXBuilder) 표: 한 주 = 칸이 차례로 붙은 줄 하나
  //   [월(달)] [주차] [월1..8] [화1..8] [수1..8] [목1..8] [금1..8] [토1..8] [일1..2]
  // → 주차 칸 바로 뒤에서 (요일×8 + 교시-1)번째 칸
  const CELL_SEL = ".cl-grid-cell,td,[role=gridcell]";
  const PER_DAY = 8;
  const cellsOf = r => [...r.children].filter(e => e.matches?.(CELL_SEL));
  // ── 주차 칸이 있는 표와 시간표 칸이 있는 표가 나뉜 화면 (경기 나이스: 왼쪽 [주차|비고], 오른쪽 [월1..|화1..]) ──
  const midY = e => { const r = e.getBoundingClientRect(); return (r.top + r.bottom) / 2; };
  const midX = e => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; };
  function alignedCells(labelRow) { // 주차 줄과 같은 높이에 있는, 다른 표의 칸들
    const cy = midY(labelRow), lg = gridOf(labelRow.firstElementChild || labelRow);
    return queryAll(CELL_SEL).filter(c => visible(c) && !(lg && lg.contains(c)) && !c.querySelector(CELL_SEL) && Math.abs(midY(c) - cy) < 6)
      .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
  }
  function dayCells(x, labelRow) { // 그 날짜 요일 머리글 아래의 칸들 (왼쪽부터)
    const lab = x._label || labelRow, doc = lab.ownerDocument;
    const head = dayHeader(doc, labelRow.getBoundingClientRect(), DAY_NAMES[weekdayOf(x.date)]);
    if (!head) return null;
    const h = head.getBoundingClientRect();
    return { head: h, cells: alignedCells(labelRow).filter(c => { const m = midX(c); return m >= h.left - 1 && m <= h.right + 1; }) };
  }
  function splitCell(x, labelRow) {
    const d = dayCells(x, labelRow);
    if (!d) { x._why = `시간표 위쪽에서 '${DAY_NAMES[weekdayOf(x.date)]}' 요일 머리글을 찾지 못했습니다. 진단 복사를 눌러 보내 주세요.`; return null; }
    if (!d.cells.length) { x._why = "그 주차 줄과 같은 높이에서 시간표 칸을 찾지 못했습니다. 진단 복사를 눌러 보내 주세요."; return null; }
    const all = alignedCells(labelRow).map(c => c.getBoundingClientRect().width).sort((a, b) => a - b);
    const ws = d.cells.map(c => c.getBoundingClientRect().width), min = all[Math.floor(all.length / 2)] || Math.min(...ws), max = Math.max(...ws); // min = 이 줄 칸 너비의 가운데 값
    if (d.cells.length < x.period || max > min * 1.6) { // 휴업일처럼 칸이 합쳐진 날
      const covers = d.cells.filter(c => { const r = c.getBoundingClientRect(); return r.width > min * 1.6; });
      x._merged = norm(covers[0]?.textContent || d.cells.map(c => c.textContent).join("")).slice(0, 20) || "합쳐진 칸";
      x._why = `그날(${x.date}) 칸이 합쳐져 있습니다(${x._merged}).`;
      return d.cells.length >= x.period && max <= min * 1.6 ? d.cells[x.period - 1] : null;
    }
    return d.cells[x.period - 1];
  }
  async function cellFor(x) {
    x._why = ""; x._merged = "";
    const row = await rowFor(x);
    if (!row) return null;
    const cells = cellsOf(row);
    const li = cells.findIndex(c => c === x._label || c.contains(x._label));
    if (li < 0) { x._why = "주차 칸이 줄 안에서 몇 번째인지 찾지 못했습니다."; return null; }
    if (cells.length < li + 1 + 5 * PER_DAY) { x._why = "지금 화면은 한 주씩 보는 「학급시간표관리」 화면입니다. 위쪽 [학기별시간표관리] 단추를 눌러 열리는 「학기별 시간표 관리」 창(주차마다 월~토 칸이 한 줄로 보이는 화면)에서 조회한 뒤 다시 실행해 주세요."; return null; } // 경기 화면 구조 확인 전까지 입력하지 않음
    const offset = weekdayOf(x.date) * PER_DAY + x.period - 1;
    if (x.period < 1 || x.period > PER_DAY) { x._why = `${x.period}교시는 범위(1~${PER_DAY}) 밖입니다.`; return null; }
    // 휴업일처럼 칸이 합쳐진 줄은 칸 수가 줄어듦 → 칸이 다 있는 다른 주 줄에서 그 열의 가로 위치를 얻어 맞춤
    const rows = row.parentElement ? [...row.parentElement.children].filter(r => r.matches?.(".cl-grid-row,tr,[role=row]")) : [row];
    const ref = rows.reduce((m, r) => cellsOf(r).length > cellsOf(m).length ? r : m, row);
    const refCells = cellsOf(ref);
    const refLi = ref === row ? li : refCells.findIndex(c => RANGE.test(norm(c.textContent)));
    const target = refCells[refLi + 1 + offset];
    if (!target) { x._why = `줄의 칸 수가 모자랍니다(칸 ${refCells.length}개).`; return null; }
    if (ref === row) return target;
    // 휴업일 등으로 칸이 합쳐진 줄: 먼저 같은 순번 칸이 같은 가로 위치면 그대로 사용
    const tr = target.getBoundingClientRect(), cx = (tr.left + tr.right) / 2, tw = tr.width;
    const same = cells[li + 1 + offset];
    if (same) { const r = same.getBoundingClientRect(); if (Math.abs((r.left + r.right) / 2 - cx) < 4 && r.width < tw * 1.6) return same; }
    // 아니면 그 가로 위치를 덮는 칸 중 "가장 좁은" 칸 (넓게 합쳐진 칸을 먼저 집지 않게)
    const covers = cells.filter(c => { const r = c.getBoundingClientRect(); return r.width > 0 && r.left <= cx + 1 && r.right >= cx - 1; })
      .sort((m, n) => m.getBoundingClientRect().width - n.getBoundingClientRect().width);
    const hit = covers[0];
    if (!hit) { x._why = "그 열 위치에서 칸을 찾지 못했습니다."; return null; }
    if (hit.getBoundingClientRect().width > tw * 1.6) x._merged = norm(hit.textContent).slice(0, 20); // 진짜로 합쳐진 칸
    return hit;
  }

  // ── 메뉴 찾기 (오른쪽 클릭 뒤 새로 나타난 것만) ──
  const MENU_SEL = '[role="menuitem"],[role="option"],input[type="button"],input[type="submit"],li,a,button,td,span,div';
  const menuText = e => e.value || e.getAttribute?.("aria-label") || e.textContent || "";
  const menuKey = x => norm(x).replace(/선생님|교사님|교사|쌤/g, "").replace(/[·ㆍ・.​-‍﻿]/g, "");
  function matches(label, exclude) {
    const want = menuKey(label);
    const found = queryAll(MENU_SEL).filter(e =>
      visible(e) && menuKey(menuText(e)) === want && !exclude.has(e) && !(exclude.grid && exclude.grid.contains(e)));
    // 안쪽 요소만 남기기 (바깥 상자와 안쪽 글자가 둘 다 잡히는 것 정리)
    return found.filter(e => !found.some(o => o !== e && e.contains(o)));
  }
  async function findMenu(label, exclude) {
    for (let turn = 0; turn < 30; turn++) {
      const found = matches(label, exclude);
      if (found.length) return found;
      const boxes = queryAll("div,ul,section").filter(e => {
        if (!visible(e) || e.scrollHeight <= e.clientHeight + 5 || (exclude.grid && (exclude.grid.contains(e) || e.contains(exclude.grid)))) return false;
        const s = e.ownerDocument.defaultView.getComputedStyle(e), r = e.getBoundingClientRect();
        return /(auto|scroll)/.test(s.overflowY) && r.width < 560 && r.height < 800;
      }).sort((a, b) => a.clientWidth * a.clientHeight - b.clientWidth * b.clientHeight);
      const box = boxes.find(e => e.scrollTop + e.clientHeight < e.scrollHeight - 2);
      if (!box) { if (turn < 5) { await sleep(150); continue; } break; }
      box.scrollTop = Math.min(box.scrollHeight, box.scrollTop + Math.max(45, box.clientHeight * 0.7));
      await sleep(100);
    }
    return null;
  }

  // 나이스 표는 "자율활동"을 "자"처럼 첫 글자만 보여 줌 → 첫 글자도 같은 과목으로 인정
  // 메뉴 이름 "자율·자치활동(이승훈)" → 과목 "자율·자치활동" → 칸 글자 "자"
  const menuSubject = x => menuKey(x.menuLabel).replace(/\([^()]*\)$/, "");
  const cellMark = x => (menuSubject(x) || norm(x.subject)).charAt(0);
  function sameSubject(text, x) {
    const t = norm(text), sub = norm(x.subject), lab = norm(x.menuLabel);
    if (isEmptyText(t)) return false;
    if (t === cellMark(x)) return true;
    if (menuSubject(x) && t === menuSubject(x)) return true;
    if (lab && t.includes(lab)) return true;
    if (sub && (t === sub || t.includes(sub) || sub.startsWith(t))) return true;
    if (x.short && t === norm(x.short)) return true;
    return false;
  }

  const nameOf = x => `${x.date.slice(5).replace("-", "/")}(${DAY_NAMES[weekdayOf(x.date)]}) ${x.period}교시`;
  // ── 담임 이름: 시간표 프로그램이 "사회(1)"처럼 반 번호를 보내면 1반 담임 이름으로 바꿔 넣음 ──
  const classKey = () => `${payload?.grade}-${payload?.classNumber}`;
  async function loadHomeroom() {
    try { const v = await chrome.storage.local.get("neisHomeroom"); homeroomInput.value = v?.neisHomeroom?.[classKey()] || ""; } catch {}
    homeroomNote.textContent = homeroomInput.value ? "" : "비워 두면 처음 메뉴가 열릴 때 가장 많이 나오는 교사 이름을 담임으로 씁니다.";
  }
  async function saveHomeroom(name) {
    try { const v = await chrome.storage.local.get("neisHomeroom"); const m = v?.neisHomeroom || {}; m[classKey()] = name; await chrome.storage.local.set({ neisHomeroom: m }); } catch {}
  }
  homeroomInput.addEventListener("change", () => { homeroomInput.value = homeroomInput.value.replace(/선생님|교사|\s/g, ""); saveHomeroom(homeroomInput.value); homeroomNote.textContent = homeroomInput.value ? "직접 입력한 담임 이름을 씁니다." : ""; });
  // 열린 오른쪽 클릭 메뉴에서 "과목(이름)"의 이름을 세어 가장 많은 이름 = 담임 (담임 교체로 여러 명이 나와도 대부분 가장 많은 사람이 담임)
  function detectHomeroom(exclude) {
    const items = queryAll(MENU_SEL).filter(e => visible(e) && !(exclude.grid && exclude.grid.contains(e)) && /^[^()]+\([^()]+\)$/.test(menuKey(menuText(e))));
    const inner = items.filter(e => !items.some(o => o !== e && e.contains(o)));
    const count = new Map();
    for (const t of new Set(inner.map(e => menuKey(menuText(e))))) { const n = t.match(/\(([^()]+)\)$/)[1]; if (!/^\d+$/.test(n)) count.set(n, (count.get(n) || 0) + 1); }
    const list = [...count].sort((a, b) => b[1] - a[1]);
    return list.length ? { name: list[0][0], hits: list[0][1], total: [...count.values()].reduce((a, b) => a + b, 0), others: list.slice(1, 3).map(v => v[0]) } : null;
  }
  async function homeroomFor(exclude) {
    if (homeroomInput.value) return homeroomInput.value;
    const d = detectHomeroom(exclude);
    if (!d) return "";
    homeroomInput.value = d.name; await saveHomeroom(d.name);
    homeroomNote.textContent = `나이스 메뉴에서 찾은 담임: ${d.name} (과목 메뉴 ${d.total}개 중 ${d.hits}개${d.others.length ? `, 그 밖에 ${d.others.join("·")}` : ""}) — 틀리면 고쳐 주세요.`;
    return d.name;
  }
  // ── 시간표 프로그램 메뉴 이름이 나이스와 다를 때 고른 메뉴 기억 ──
  let menuMap = {};
  try { chrome.storage.local.get("neisMenuMap").then(v => { menuMap = v?.neisMenuMap || {}; }); } catch {}
  const saveMenuMap = () => { try { chrome.storage.local.set({ neisMenuMap: menuMap }); } catch {} };
  // ── 이 PC에서 칸마다 마지막으로 넣은 메뉴 기록 (나이스 칸은 과목 첫 글자만 보여서, 교사만 바뀐 칸은 이 기록으로 알아챔) ──
  let applied = {}, appliedDirty = 0;
  const appliedKey = () => `${payload?.school}|${payload?.grade}-${payload?.classNumber}`;
  const slotId = x => `${x.date}|${x.period}`;
  async function loadApplied() { try { const v = await chrome.storage.local.get("neisApplied"); applied = v?.neisApplied?.[appliedKey()] || {}; } catch { applied = {}; } }
  async function saveApplied(force) { if (!force && ++appliedDirty % 25) return; try { const v = await chrome.storage.local.get("neisApplied"); const m = v?.neisApplied || {}; m[appliedKey()] = applied; await chrome.storage.local.set({ neisApplied: m }); } catch {} }
  const teacherChanged = x => { const p = applied[slotId(x)]; return !!p && !!x.menuLabel && p !== menuKey(x.menuLabel); };
  function askMenu(x, names) {
    return new Promise((resolve, reject) => {
      const box = document.createElement("div");
      box.style.cssText = "margin-top:9px;padding:10px;border:2px solid #e3a008;border-radius:9px;background:#fff8e6";
      box.innerHTML = `<b>어느 메뉴로 넣을까요?</b><div style="font-size:13px;margin:4px 0">${nameOf(x)} · 시간표 프로그램이 보낸 이름: <b>${x.menuLabel}</b></div>`;
      const keep = document.createElement("label");
      keep.style.cssText = "display:block;font-size:13px;margin-top:6px";
      keep.innerHTML = `<input type="checkbox" checked> 같은 이름(${x.menuLabel})은 계속 이 메뉴로`;
      const done = v => { clearInterval(watch); box.remove(); v === null ? reject(Error("사용자가 중지했습니다.")) : resolve(v); };
      for (const n of names) {
        const b = document.createElement("button");
        b.textContent = n;
        b.onclick = () => { if (keep.querySelector("input").checked) { menuMap[menuKey(x.menuLabel)] = n; saveMenuMap(); } done(n); };
        box.append(b);
      }
      box.append(keep);
      status.after(box);
      show(`${nameOf(x)}: 메뉴를 골라 주세요.`, true);
      const watch = setInterval(() => { if (halt) done(null); }, 300);
    });
  }
  // ── 한 칸 입력 ──
  const rowOf = c => c?.closest?.(".cl-grid-row,tr,[role=row]");
  // 칸이 지금 이 순간 정말 그 날짜의 주차 줄에 있는지 (나이스 표는 줄 칸을 재사용해 다시 그림)
  function rowHasDate(cell, x) {
    const r = rowOf(cell); if (!cell?.isConnected || !r) return false;
    let m = norm(r.textContent).match(RANGE);
    if (!m) { const l = weekLabels().find(l => Math.abs(midY(rowOf(l.e) || l.e) - midY(cell)) < 6); if (!l) return false; m = norm(l.e.textContent).match(RANGE); }
    if (!m) return false;
    const want = toNum(x.date), from = +m[2] * 10000 + +m[3] * 100 + +m[4], to = +m[5] * 10000 + +m[6] * 100 + +m[7];
    return from <= want && want <= to;
  }
  async function freshCell(x) {
    for (let k = 0; k < 4; k++) {
      const c = await cellFor(x);
      if (c && rowHasDate(c, x)) {
        await stable(() => c.getBoundingClientRect().top, 1000);
        if (rowHasDate(c, x)) return c;
      }
      await sleep(250);
    }
    return null;
  }
  // 같은 열의 다른 주차 칸 내용 기록 (엉뚱한 줄에 들어가면 알아채기 위해)
  function columnCell(rr, snap) {
    const cs = cellsOf(rr);
    return cs.length === snap.len ? cs[snap.idx] : cs.find(q => { const b = q.getBoundingClientRect(); return b.left <= snap.cx && b.right >= snap.cx; });
  }
  function columnSnapshot(cell) {
    const r = rowOf(cell), b = cell.getBoundingClientRect();
    const snap = { map: new Map(), parent: r.parentElement, idx: cellsOf(r).indexOf(cell), cx: (b.left + b.right) / 2, len: cellsOf(r).length };
    for (const rr of [...(r.parentElement?.children || [])]) {
      const m = norm(rr.textContent).match(RANGE); if (!m) continue;
      snap.map.set(m[1], norm(columnCell(rr, snap)?.textContent));
    }
    return snap;
  }
  function changedRows(snap) {
    const out = [];
    for (const rr of [...(snap.parent?.children || [])]) {
      const m = norm(rr.textContent).match(RANGE); if (!m || !snap.map.has(m[1])) continue;
      if (norm(columnCell(rr, snap)?.textContent) !== snap.map.get(m[1])) out.push(`${m[1]}주차`);
    }
    return out;
  }
  // 방학·휴업 같은 칸은 절대 건드리지 않음 (나이스는 "겨울방학"을 칸마다 한 글자씩 빨간 글씨로 넣음)
  const PROTECT_WORD = /(방학|휴업|휴일|공휴|재량|개교|축제|대체|졸업|입학|선거|휴교)/;
  function isRed(el) {
    for (const e of [el, ...el.querySelectorAll("*")]) {
      const m = getComputedStyle(e).color.match(/\d+/g); if (!m) continue;
      const [r, g, b] = m.map(Number);
      if (norm(e.textContent) && r > 180 && g < 80 && b < 80) return true;
    }
    return false;
  }
  function dayText(cell, x) {
    const r = rowOf(cell), cs = cellsOf(r), li = cs.findIndex(c => RANGE.test(norm(c.textContent)));
    if (li < 0 || cs.length < li + 1 + 5 * PER_DAY) { const lr = x._label ? rowOf(x._label) || x._label.parentElement : null; const d = lr && dayCells(x, lr); return d ? d.cells.map(c => norm(c.textContent)).join("") : ""; }
    const st = li + 1 + weekdayOf(x.date) * PER_DAY;
    return cs.slice(st, st + PER_DAY).map(c => norm(c.textContent)).join("");
  }
  function protectedReason(cell, x) {
    const word = dayText(cell, x).match(PROTECT_WORD);
    if (word) return `그날이 '${dayText(cell, x)}'로 되어 있습니다`;
    if (!isEmptyText(cell.textContent) && isRed(cell)) return `빨간 글씨(${norm(cell.textContent)}) 칸입니다`;
    return "";
  }
  const rowTexts = cell => cellsOf(rowOf(cell)).map(c => norm(c.textContent));
  // 같은 줄에서 목표 칸 말고 다른 칸이 바뀌었는지 (공백삽입·삭제처럼 칸이 밀리면 멈춤)
  function rowShifted(before, cell) {
    const now = rowTexts(cell), idx = cellsOf(rowOf(cell)).indexOf(cell);
    if (now.length !== before.length) return true;
    return now.some((t, i) => i !== idx && t !== before[i]);
  }
  async function enter(x, overwrite = false) {
    let cell = await freshCell(x);
    if (!cell) throw Error(`${x.date}(${DAY_NAMES[weekdayOf(x.date)]}) ${x.period}교시 칸을 찾지 못했습니다. ${x._why || (x._neisWeek ? `나이스 ${x._neisWeek}주차 줄은 찾았습니다.` : "이 날짜가 든 주차 줄로 이동하지 못했습니다. 조회를 먼저 눌러 주세요.")}`);
    const old = norm(cell.textContent);
    const force = teacherChanged(x); // 같은 과목이지만 지난번에 넣은 교사와 다름 → 다시 넣음
    if (sameSubject(old, x) && !force) { if (!applied[slotId(x)]) { applied[slotId(x)] = menuKey(x.menuLabel); saveApplied(); } return; } // 이미 같은 과목이 들어 있으면 건너뜀
    const prot = protectedReason(cell, x);
    if (prot) throw Error(`${x.date} ${x.period}교시: ${prot}. 방학·휴업 칸은 건드리지 않습니다. 시간표 프로그램 자료를 확인해 주세요.`);
    if (x._merged && !isEmptyText(old)) throw Error(`${x.date} ${x.period}교시 자리가 '${x._merged}' 칸으로 합쳐져 있습니다. 시간표 프로그램와 나이스의 휴업일 설정을 확인해 주세요.`);
    if (!isEmptyText(old) && !overwrite && !force) throw Error(`${x.date} ${x.period}교시에 다른 내용(${cell.textContent.trim().slice(0, 20)})이 있습니다. (넣을 메뉴: ${x.menuLabel})`);

    const snap = columnSnapshot(cell), rowBefore = rowTexts(cell);
    const exclude = new Set(matches(x.menuLabel, new Set()));
    exclude.grid = cell.closest(".cl-grid,table,[role=grid],.ag-root,.wj-flexgrid") || cell.parentElement?.parentElement;
    mouse(cell, false); await sleep(150);   // 칸 선택
    if (!rowHasDate(cell, x)) {           // 누르는 사이 표가 다시 그려졌으면 다시 찾기
      cell = await freshCell(x);
      if (!cell) throw Error(`${x.date} ${x.period}교시: 칸을 누르는 사이 표가 다시 그려졌습니다. 이어 입력하기를 눌러 주세요.`);
      mouse(cell, false); await sleep(150);
    }
    mouse(cell, true); await sleep(220);    // 오른쪽 클릭
    const key = menuKey(x.menuLabel);
    let label = menuMap[key] || x.menuLabel;
    const num = norm(x.menuLabel).match(/^(.+)\((\d+)\)$/);   // 예: 사회(1) → 사회(담임)
    if (num && !menuMap[key]) {
      await sleep(150);
      const hr = await homeroomFor(exclude);
      if (hr) label = `${num[1]}(${hr})`;
    }
    const spec = !num && /\(전담\)$/.test(norm(x.menuLabel)); // 전담 이름 없이 "과목(전담)"으로 온 칸
    let choices = spec && !menuMap[key] ? null : await findMenu(label, exclude);
    // 메뉴 이름이 안 맞으면(예: 시간표 프로그램이 "사회(1)"처럼 보냄): 같은 과목 메뉴가 하나면 그것, 여럿이면 물어봄
    if (!choices) {
      const subj = menuSubject(x) || menuKey(x.subject);
      const pool = queryAll(MENU_SEL).filter(e => visible(e) && !exclude.has(e) && !(exclude.grid && exclude.grid.contains(e)) && /^[^()]+\([^()]+\)$/.test(menuKey(menuText(e))));
      let want = [];
      for (const test of [k => k.startsWith(subj + "("), k => k.startsWith(subj), k => subj.length > 2 && k.startsWith(subj.slice(0, 2)), k => k.startsWith(subj.charAt(0))]) {
        want = pool.filter(e => test(menuKey(menuText(e)))); if (want.length) break;
      }
      let inner = want.filter(e => !want.some(o => o !== e && e.contains(o)));
      if (num && homeroomInput.value) { const mine = inner.filter(e => menuKey(menuText(e)).endsWith(`(${menuKey(homeroomInput.value)})`)); if (mine.length) inner = mine; } // 담임 수업이면 담임 이름 메뉴 먼저
      if (!num) { // 전담 수업: 담임이 아닌 선생님 메뉴 중에서 (한 명이면 자동, 여럿이면 물어봄)
        const hr = homeroomInput.value || await homeroomFor(exclude);
        const others = hr ? inner.filter(e => !menuKey(menuText(e)).endsWith(`(${menuKey(hr)})`)) : inner;
        if (spec && !others.length) { escape(cell.ownerDocument); throw Error(`${nameOf(x)}: 나이스 메뉴에 ${menuSubject(x) || x.subject} 전담 선생님이 없습니다(담임 ${hr || "?"} 메뉴만 있음). 나이스의 교과 담당 교사 설정을 확인해 주세요.`); }
        if (others.length) inner = others;
      }
      let names = [...new Set(inner.map(e => menuText(e).trim()))];
      if (!names.length) names = [...new Set(pool.filter(e => !pool.some(o => o !== e && e.contains(o))).map(e => menuText(e).trim()))].sort(); // 비슷한 과목도 없으면 과목 메뉴 전체에서 고르게 함
      if (names.length === 1 && inner.length) choices = [inner[0]];
      else if (names.length > 1) {
        escape(cell.ownerDocument); await sleep(200);
        const picked = await askMenu(x, names);           // 패널에서 고르기
        label = picked;
        mouse(cell, false); await sleep(150);
        mouse(cell, true); await sleep(220);
        choices = await findMenu(picked, exclude);
      }
    }
    if (!choices) { escape(cell.ownerDocument); throw Error(`'${x.menuLabel}' 메뉴가 나이스에 없습니다. 시간표 프로그램이 보낸 과목·교사 이름을 확인해 주세요. (메뉴가 아예 안 떴다면 알려 주세요)`); }
    if (choices.length !== 1) { escape(cell.ownerDocument); throw Error(`${x.menuLabel} 메뉴가 ${choices.length}개입니다.`); }
    choices[0].scrollIntoView({ block: "nearest" });
    await sleep(60);
    mouse(choices[0], false);

    // 확인: 매번 날짜로 칸을 새로 찾아서 그 칸에 들어갔는지 확인
    const ok = await waitAsync(async () => {
      const c = await cellFor(x);
      return c && rowHasDate(c, x) && sameSubject(c.textContent, x);
    }, 4000, 300);
    if (!ok) {
      const moved = changedRows(snap);
      if (moved.length) throw Error(`${x.date} ${x.period}교시 과목이 다른 줄(${moved.join(", ")})에 들어간 것 같습니다. 그 칸을 지운 뒤 이어 입력하기를 눌러 주세요.`);
      const now = (await cellFor(x))?.textContent?.trim() || "빈칸";
      throw Error(`${x.date} ${x.period}교시 입력 결과를 확인하지 못했습니다. (칸 내용: ${now.slice(0, 20)} / 기대한 글자: ${cellMark(x)} / 메뉴: ${x.menuLabel})`);
    }
    { const c = await cellFor(x); if (c && rowShifted(rowBefore, c)) throw Error(`${x.date} ${x.period}교시를 넣는 사이 같은 줄의 다른 칸도 바뀌었습니다. 저장하지 말고 확인해 주세요.`); }
    // 넣었는데 다른 줄도 바뀌었으면 멈춤
    const extra = changedRows(snap).filter(w => w !== `${x._neisWeek}주차`);
    if (extra.length) throw Error(`${x.date} ${x.period}교시를 넣는 사이 다른 줄(${extra.join(", ")})도 바뀌었습니다. 확인해 주세요.`);
    applied[slotId(x)] = menuKey(x.menuLabel); saveApplied();
    // 다음 칸 전에 표 다시 그리기가 끝날 때까지 기다림
    await sleep(250);
    await stable(() => (findRow(x), x._label?.getBoundingClientRect().top ?? 0), 1500);
  }


  // ── 나이스에만 있는 칸 지우기: 오른쪽 클릭 → 정확히 "수업삭제" (공백삭제·일/주차/요일 수업삭제는 쓰지 않음) ──
  async function removeLesson(x) {
    let cell = await freshCell(x);
    if (!cell) throw Error(`${x.date} ${x.period}교시 칸을 찾지 못했습니다. ${x._why || ""}`);
    if (isEmptyText(cell.textContent)) return;
    const prot = protectedReason(cell, x);
    if (prot) throw Error(`${x.date} ${x.period}교시: ${prot}. 지우지 않았습니다.`);
    const snap = columnSnapshot(cell), rowBefore = rowTexts(cell);
    const exclude = new Set(matches("수업삭제", new Set()));
    exclude.grid = cell.closest(".cl-grid,table,[role=grid],.ag-root,.wj-flexgrid") || cell.parentElement?.parentElement;
    mouse(cell, false); await sleep(150);
    if (!rowHasDate(cell, x)) { cell = await freshCell(x); if (!cell) throw Error(`${x.date} ${x.period}교시: 표가 다시 그려졌습니다. 다시 눌러 주세요.`); mouse(cell, false); await sleep(150); }
    mouse(cell, true); await sleep(220);
    const choices = await findMenu("수업삭제", exclude);
    if (!choices || choices.length !== 1) { escape(cell.ownerDocument); throw Error(`'수업삭제' 메뉴를 ${choices ? choices.length + "개" : "못"} 찾았습니다. 지우지 않았습니다.`); }
    mouse(choices[0], false);
    const ok = await waitAsync(async () => { const c = await cellFor(x); return c && rowHasDate(c, x) && isEmptyText(c.textContent); }, 4000, 300);
    if (!ok) throw Error(`${x.date} ${x.period}교시 수업삭제 결과를 확인하지 못했습니다.`);
    const c = await cellFor(x);
    if (c && rowShifted(rowBefore, c)) throw Error(`${x.date} ${x.period}교시를 지우는 사이 같은 줄의 다른 칸도 바뀌었습니다. 저장하지 말고 확인해 주세요.`);
    const moved = changedRows(snap).filter(w => w !== `${x._neisWeek}주차`);
    if (moved.length) throw Error(`${x.date} ${x.period}교시를 지우는 사이 다른 줄(${moved.join(", ")})도 바뀌었습니다. 확인해 주세요.`);
    delete applied[slotId(x)]; saveApplied();
    await sleep(250);
  }
  // ── 다 넣은 뒤 저장 ──
  async function save() {
    const pick = label => queryAll('button,a,input[type="button"],[role="button"],div,span').filter(e =>
      visible(e) && menuKey(menuText(e)) === menuKey(label) && ![...e.children].some(c => visible(c) && menuKey(menuText(c)) === menuKey(label)) && onTop(e));
    const btn = pick("저장").sort((m, n) => m.getBoundingClientRect().top - n.getBoundingClientRect().top)[0];
    if (!btn) throw Error("입력은 끝났지만 '저장' 버튼을 찾지 못했습니다. 직접 저장을 눌러 주세요.");
    const before = new Set([...pick("확인"), ...pick("예")]);
    mouse(btn, false);
    // 나이스 확인 창("저장하시겠습니까?" 등)이 뜨면 확인 — 첫 창은 "저장" 문구가 있을 때만
    let last = "저장 버튼을 눌렀습니다";
    for (let step = 0; step < 2; step++) {
      const dlgBtn = await waitAsync(() => [...pick("확인"), ...pick("예")].find(e => !before.has(e)), 4000, 200);
      if (!dlgBtn) break;
      const box = dlgBtn.closest('[role="dialog"],.cl-dialog,.cl-popup,.cl-messagebox') || dlgBtn.parentElement?.parentElement?.parentElement;
      const msg = norm(box?.textContent).slice(0, 60);
      if (step === 0 && !/저장/.test(msg)) throw Error(`저장을 눌렀더니 다른 확인 창이 떴습니다: "${msg}" 직접 확인해 주세요.`);
      before.add(dlgBtn);
      mouse(dlgBtn, false);
      last = msg;
      await sleep(600);
    }
    // 저장이 실제로 됐는지: 표의 "수정됨" 표시가 사라져야 함
    const cleared = await waitAsync(() => queryAll(".cl-grid-row.cl-modified,.cl-grid-cell.cl-modified").length === 0, 8000, 300);
    if (!cleared) throw Error(`저장을 눌렀지만 아직 저장 안 된 칸이 남아 있습니다(${last}). 위쪽 '저장'을 직접 눌러 주세요. 다시 조회하면 저장 안 된 칸은 사라집니다.`);
    return last;
  }

  // ── 실행 ──
  // 저장 전 나이스 페이지를 새로고침하면 넣은 칸이 사라지므로, 진행 번호를 믿지 않고
  // 항상 처음부터 훑으며 "이미 같은 과목이면 건너뛰기"로 이어 감. 끝나면 전체를 다시 확인한 뒤 저장.
  async function verifyAll() {
    const missing = [];
    for (let i = 0; i < payload.lessons.length; i++) {
      if (halt) throw Error("사용자가 중지했습니다.");
      const x = payload.lessons[i];
      show(`최종 확인 ${i + 1}/${payload.lessons.length} · ${x.date}(${DAY_NAMES[weekdayOf(x.date)]}) ${x.period}교시`);
      const c = await freshCell(x);
      if (!c || !sameSubject(c.textContent, x)) missing.push(i);
    }
    return missing;
  }
  async function run() {
    if (!(await load())) return; // 시작할 때마다 시간표 프로그램이 보낸 최신 자료로
    if (!payload?.lessons?.length) return;
    halt = false; start.hidden = true; stop.hidden = false; stop.disabled = false;
    try {
      const saved = await request({ type: "GET_NEIS_TRANSFER" });
      if (saved?.error) throw Error("입력 도우미 연결이 끊어졌습니다. 나이스 페이지를 새로고침해 주세요.");
      const n = payload.lessons.length;
      // 한 번만 훑음: 칸마다 넣자마자 그 자리에서 확인하므로 끝나고 다시 훑지 않음
      for (let i = 0; i < n; i++) {
        if (halt) throw Error("사용자가 중지했습니다.");
        const x = payload.lessons[i];
        x._status = `${i + 1}/${n} · ${x.date}(${DAY_NAMES[weekdayOf(x.date)]}) ${x.period}교시 · ${x.menuLabel}`;
        show(x._status);
        await enter(x, overwrite.checked);
      }
      if (autoSave.checked) {
        show(`${n}칸 완료 · 저장하는 중입니다.`);
        const msg = await save();
        show(`완료: ${n}칸 입력하고 저장했습니다. (${msg})`);
      } else show(`완료: ${n}칸 입력했습니다. 저장은 직접 눌러 주세요.`);
    } catch (e) {
      show(`중단: ${e.message}`, true);
      console.warn("[시간표 프로그램 도우미]", e);
    } finally {
      start.hidden = false; start.textContent = "이어 입력하기 (빈 칸만)"; stop.hidden = true; saveApplied(true);
    }
  }

  async function load() {
    const s = await request({ type: "GET_NEIS_TRANSFER" });
    start.disabled = true;
    if (s?.error) { target.textContent = "입력 도우미 연결이 끊어졌습니다. 이 나이스 페이지를 새로고침해 주세요."; show("새 버전을 설치한 뒤에는 나이스 페이지도 새로고침해야 합니다.", true); return false; }
    payload = s?.neisTransfer;
    if (!payload) { target.textContent = "시간표 프로그램에서 먼저 등록 준비를 해 주세요."; return false; }
    if (Date.parse(payload.expiresAt) < Date.now()) { target.textContent = "전달 자료의 2시간 유효기간이 지났습니다. 시간표 프로그램에서 다시 준비해 주세요."; return false; }
    loadHomeroom(); await loadApplied();
    target.textContent = `${payload.school} · ${payload.grade}학년 ${payload.classNumber}반 · ${payload.startDate}~${payload.endDate} · ${payload.lessons.length}칸`;
    start.disabled = false; start.textContent = "입력 시작";
    return true;
  }

  start.onclick = run;
  stop.onclick = () => { halt = true; stop.disabled = true; };
  reload.onclick = async () => { if (await load()) show(`${payload.grade}학년 ${payload.classNumber}반의 새 기간 설정을 불러왔습니다.`); };
  // ── 지금 나이스에 실제로 어디까지 들어 있는지 ──
  // 지금 나이스에 실제로 어떻게 들어 있는지 + 시간표와 다른 칸, 시간표에 없는데 나이스에만 있는 칸
  let lastScan = null;
  function* datesIn(from, to) {
    const [y1, m1, d1] = from.split("-").map(Number), [y2, m2, d2] = to.split("-").map(Number);
    for (let d = new Date(y1, m1 - 1, d1), end = new Date(y2, m2 - 1, d2); d <= end; d.setDate(d.getDate() + 1))
      yield `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  async function scan() {
    if (!(await load())) return;
    if (!payload?.lessons?.length) return;
    halt = false; start.hidden = true; reset.disabled = true; fix.hidden = true; stop.hidden = false; stop.disabled = false;
    const n = payload.lessons.length, ok = [], empty = [], diff = [], lost = [], extra = [];
    try {
      for (let i = 0; i < n; i++) {
        if (halt) throw Error("사용자가 중지했습니다.");
        const x = payload.lessons[i];
        show(`나이스 상태 확인 중 ${i + 1}/${n} · ${nameOf(x)}`);
        const c = await freshCell(x);
        if (!c) lost.push(i);
        else if (sameSubject(c.textContent, x)) { if (teacherChanged(x)) diff.push({ i, now: "교사 바뀜" }); else ok.push(i); }
        else if (isEmptyText(c.textContent)) empty.push(i);
        else diff.push({ i, now: c.textContent.trim().slice(0, 6) });
      }
      // 시간표엔 수업이 없는데 나이스에만 과목이 든 칸 (월~금, 1~8교시)
      const has = new Set([...payload.lessons.map(x => `${x.date}|${x.period}`), ...(payload.keep || [])]);
      for (const date of datesIn(payload.startDate, payload.endDate)) {
        if (weekdayOf(date) > 4) continue;
        for (let period = 1; period <= PER_DAY; period++) {
          if (halt) throw Error("사용자가 중지했습니다.");
          if (has.has(`${date}|${period}`)) continue;
          const x = { date, period };
          show(`시간표에 없는 칸 확인 중 · ${nameOf(x)}`);
          const c = await freshCell(x);
          const t = c ? norm(c.textContent) : "";
          if (c && !x._merged && t.length === 1 && !protectedReason(c, x)) extra.push({ x, now: t });
        }
      }
      lastScan = { diff, empty, extra };
      const lines = [`${n}칸 중 ${ok.length}칸 맞음`];
      if (empty.length) lines.push(`빈칸 ${empty.length} · 첫 빈칸 ${nameOf(payload.lessons[empty[0]])}`);
      if (diff.length) lines.push(`틀린 과목 ${diff.length} · ${diff.slice(0, 4).map(d => `${nameOf(payload.lessons[d.i])} ${d.now}→${cellMark(payload.lessons[d.i])}`).join(", ")}${diff.length > 4 ? " 등" : ""}`);
      if (extra.length) lines.push(`시간표엔 없는데 나이스에만 있는 칸 ${extra.length} · ${extra.slice(0, 4).map(e => `${nameOf(e.x)} ${e.now}`).join(", ")}${extra.length > 4 ? " 등" : ""} `);
      if (lost.length) lines.push(`칸 못 찾음 ${lost.length} · ${nameOf(payload.lessons[lost[0]])}`);
      if (!empty.length && !diff.length && !lost.length && !extra.length) lines.push("시간표와 모두 같습니다.");
      show(lines.join(" / "), diff.length + lost.length + extra.length > 0);
      if (diff.length || empty.length || extra.length) {
        fix.hidden = false;
        fix.textContent = [diff.length && `틀린 칸 ${diff.length}개 고치기`, empty.length && `빈칸 ${empty.length}개 채우기`, extra.length && `나이스에만 있는 ${extra.length}칸 수업삭제`].filter(Boolean).join(" · ");
      }
    } catch (e) { show(`중단: ${e.message}`, true); }
    finally { start.hidden = false; reset.disabled = false; stop.hidden = true; }
  }
  // 확인 목록을 본 뒤 누르는 "고치기"
  async function fixDiffs() {
    if (!lastScan) return;
    halt = false; fix.hidden = true; start.hidden = true; reset.disabled = true; stop.hidden = false; stop.disabled = false;
    try {
      const jobs = [...lastScan.diff.map(d => ({ i: d.i, over: true })), ...lastScan.empty.map(i => ({ i, over: false }))].sort((m, n) => m.i - n.i);
      let k = 0;
      for (const j of jobs) {
        if (halt) throw Error("사용자가 중지했습니다.");
        const x = payload.lessons[j.i];
        x._status = `고치는 중 ${++k}/${jobs.length} · ${nameOf(x)} → ${x.menuLabel}`;
        show(x._status);
        await enter(x, j.over);
      }
      let d = 0;
      for (const e of lastScan.extra) {
        if (halt) throw Error("사용자가 중지했습니다.");
        show(`수업삭제 ${++d}/${lastScan.extra.length} · ${nameOf(e.x)} (${e.now})`);
        await removeLesson({ ...e.x });
      }
      if (autoSave.checked) { show("모두 맞음 · 저장하는 중입니다."); const msg = await save(); show(`완료: ${jobs.length}칸 고치고 ${lastScan.extra.length}칸 지운 뒤 저장했습니다. (${msg})`); }
      else show(`완료: ${jobs.length}칸 고치고 ${lastScan.extra.length}칸 지웠습니다. 저장은 직접 눌러 주세요.`);
      lastScan = null;
    } catch (e) { show(`중단: ${e.message}`, true); }
    finally { start.hidden = false; reset.disabled = false; stop.hidden = true; saveApplied(true); }
  }
  reset.onclick = scan;
  fix.onclick = fixDiffs;
  // ── 진단: 표 구조만 모아 복사 (칸 글자는 앞 6자만) ──
  const tagOf = e => !e ? null : `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""}${typeof e.className === "string" && e.className.trim() ? "." + e.className.trim().split(/\s+/).slice(0, 4).join(".") : ""}`;
  const chain = (e, n = 8) => { const out = []; for (let p = e; p && out.length < n; p = p.parentElement) out.push(tagOf(p)); return out; };
  const box = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; };
  const txt = e => norm(e?.textContent).slice(0, 6);
  async function diagnose() {
    const out = { ver: chrome.runtime.getManifest().version, frames: docs().length, win: [innerWidth, innerHeight] };
    try {
      const saved = await request({ type: "GET_NEIS_TRANSFER" });
      const p = saved?.neisTransfer, i = Number(saved?.neisProgress || 0), x = p?.lessons?.[i];
      out.lesson = x ? { i, date: x.date, period: x.period, day: x.day, week: x.week, menuLabel: x.menuLabel, subject: x.subject } : null;
      const labels = weekLabels();
      out.weekLabels = labels.slice(0, 40).map(l => ({ w: l.week, box: box(l.e), tag: tagOf(l.e) }));
      if (x) {
        const row = findRow(x), lab = x._label;
        out.label = lab ? { chain: chain(lab), box: box(lab) } : null;
        out.row = row ? { tag: tagOf(row), box: box(row), kids: row.children.length, kidTags: [...row.children].slice(0, 6).map(tagOf) } : null;
        if (lab) {
          const r = lab.getBoundingClientRect(), d = lab.ownerDocument;
          out.atLabel = d.elementsFromPoint(r.left + 20, r.top + r.height / 2).slice(0, 8).map(e => ({ t: tagOf(e), x: txt(e) }));
          out.scrollParents = []; for (let q = lab.parentElement; q; q = q.parentElement) { const st = d.defaultView.getComputedStyle(q); if (q.scrollHeight > q.clientHeight + 5 || q.scrollWidth > q.clientWidth + 5) out.scrollParents.push({ t: tagOf(q), oy: st.overflowY, ox: st.overflowX, sh: q.scrollHeight, ch: q.clientHeight, st: q.scrollTop, sw: q.scrollWidth, cw: q.clientWidth, sl: q.scrollLeft }); }
          if (row) { const cs = cellsOf(row), li = cs.findIndex(c => c.contains(lab)), t = cs[li + 1 + weekdayOf(x.date) * PER_DAY + x.period - 1];
            out.byIndex = { cells: cs.length, labelIdx: li, target: t ? { t: tagOf(t), box: box(t), x: txt(t) } : null }; }
          const dayName = DAY_NAMES[weekdayOf(x.date)], head = dayHeader(d, r, dayName);
          out.dayHeader = head ? { t: tagOf(head), box: box(head) } : null;
          if (head) {
            const hr = head.getBoundingClientRect(), slot = periodSlot(d, r, hr.left, hr.right, x.period);
            out.slot = slot ? { t: tagOf(slot.e), x: Math.round(slot.x), box: box(slot.e) } : null;
            const dc = row ? dayCells(x, row) : null;
            out.dayCells = dc ? dc.cells.slice(0, 12).map(c => ({ t: tagOf(c), box: box(c), x: txt(c) })) : null;
            if (slot) {
              const py = row ? row.getBoundingClientRect().top + row.getBoundingClientRect().height / 2 : r.top + r.height / 2;
              out.atCell = d.elementsFromPoint(slot.x, py).slice(0, 12).map(e => ({ t: tagOf(e), box: box(e), x: txt(e) }));
            }
          }
        }
      }
      // 나뉜 표 진단: 주차 줄과 같은 높이의 다른 표 칸, 그 위의 머리글
      if (x && x._label) {
        const lr = rowOf(x._label) || x._label.parentElement, lb = lr.getBoundingClientRect(), lg = gridOf(x._label);
        out.aligned = alignedCells(lr).slice(0, 60).map(c => ({ t: tagOf(c), box: box(c), x: txt(c) }));
        out.heads = queryAll("div,span,td,th").filter(e => visible(e) && !e.children.length && !(lg && lg.contains(e)) && norm(e.textContent).length && norm(e.textContent).length <= 4)
          .filter(e => { const r = e.getBoundingClientRect(); return r.bottom <= lb.top + 4 && r.top > lb.top - 160 && r.left >= lb.right - 4; })
          .slice(0, 70).map(e => ({ x: txt(e), box: box(e) }));
      }
      // 저장 관련: 수정됨 표시 수, 저장 버튼, 떠 있는 확인 창
      out.modified = queryAll(".cl-modified").length;
      out.saveBtns = queryAll('button,a,input[type="button"],[role="button"],div,span').filter(e => visible(e) && menuKey(menuText(e)) === "저장" && ![...e.children].some(c => visible(c) && menuKey(menuText(c)) === "저장")).slice(0, 4).map(e => ({ t: tagOf(e), box: box(e), top: onTop(e), chain: chain(e, 4) }));
      out.dialogs = queryAll('[role="dialog"],[role="alertdialog"],.cl-dialog,.cl-messagebox,.cl-popup,.cl-notifier').filter(visible).slice(0, 5).map(e => ({ t: tagOf(e), box: box(e), text: norm(e.textContent).slice(0, 50),
        btns: [...e.querySelectorAll('button,a,input[type="button"],[role="button"],.cl-button')].filter(visible).slice(0, 5).map(b => ({ t: tagOf(b), x: norm(menuText(b)).slice(0, 8), top: onTop(b) })) }));
    } catch (e) { out.error = String(e); }
    const text = "```json\n" + JSON.stringify(out) + "\n```";
    try { await navigator.clipboard.writeText(text); show("진단 내용을 복사했습니다. Claude 대화창에 붙여넣어 주세요."); }
    catch { const ta = document.createElement("textarea"); ta.value = text; panel.append(ta); ta.select(); document.execCommand("copy"); ta.remove(); show("진단 내용을 복사했습니다. Claude 대화창에 붙여넣어 주세요."); }
  }
  diag.onclick = diagnose;
  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local" || !changes.neisTransfer) return;
      if (!stop.hidden) return; // 입력 중이면 끝난 뒤 다음 시작 때 반영
      lastScan = null; fix.hidden = true; menuMap = {}; saveMenuMap();
      load().then(ok => { if (ok) pill.textContent = "시간표 입력 도우미 · 새 자료"; if (ok) show(`시간표 프로그램에서 새 자료를 받았습니다: ${payload.grade}학년 ${payload.classNumber}반 · ${payload.startDate}~${payload.endDate} · ${payload.lessons.length}칸`); });
    });
  } catch {}
  load();
})();
