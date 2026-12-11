// 학교 통합 시간 관리 프로그램(timetable.html) ↔ 도우미 연결 (원본: 학년플래너 도우미 1.0.34)
// - schema 이름이 조금 달라도 lessons 배열이 있으면 받음
// - 받기 실패 시 이유를 SCHOOL_PLANNER_NEIS_FAILED 로 알려 주고 콘솔에 남김
(() => {
  const post = m => window.postMessage(m, location.origin);
  const alive = () => { try { return !!chrome.runtime?.id; } catch { return false; } };
  window.addEventListener("message", e => {
    if (e.source !== window || e.origin !== location.origin) return;
    const d = e.data || {};
    if (d.type === "SCHOOL_PLANNER_NEIS_PING") { if (alive()) post({ type: "SCHOOL_PLANNER_NEIS_READY" }); return; }
    if (d.type !== "SCHOOL_PLANNER_NEIS_TRANSFER") return;
    const p = d.payload;
    const fail = reason => { console.warn("[나이스 도우미] 받기 실패:", reason, p); post({ type: "SCHOOL_PLANNER_NEIS_FAILED", reason }); };
    if (!alive()) return fail("도우미가 새로 설치·새로고침되었습니다. 이 페이지를 새로고침(F5)한 뒤 다시 보내 주세요.");
    if (!p || !Array.isArray(p.lessons) || !p.lessons.length) return fail("보낸 자료에 lessons(수업 목록)가 없습니다.");
    const payload = { ...p, schema: "school-planner-neis-v1" };
    if (!payload.expiresAt) payload.expiresAt = new Date(Date.now() + 2 * 3600 * 1000).toISOString();
    try {
      chrome.runtime.sendMessage({ type: "SAVE_NEIS_TRANSFER", payload }, r => {
        if (chrome.runtime.lastError || !r?.ok) return fail(chrome.runtime.lastError?.message || "도우미가 저장하지 못했습니다.");
        console.info("[나이스 도우미] 받음:", payload.lessons.length, "칸");
        post({ type: "SCHOOL_PLANNER_NEIS_RECEIVED" });
      });
    } catch (err) { fail(String(err)); }
  });
  if (alive()) post({ type: "SCHOOL_PLANNER_NEIS_READY" });
})();
