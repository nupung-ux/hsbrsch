// 아이콘을 눌렀을 때: 사용법과 지금 받아 둔 자료 상태를 보여 준다
document.getElementById("ver").textContent = "버전 " + chrome.runtime.getManifest().version;
chrome.storage.local.get(["neisTransfer"]).then(({ neisTransfer: p }) => {
  const el = document.getElementById("state");
  if (!p || !p.lessons) { el.className = "box no"; el.textContent = "아직 받은 자료가 없습니다. 시간표 프로그램에서 먼저 보내 주세요."; return; }
  const left = Date.parse(p.expiresAt) - Date.now();
  if (left <= 0) { el.className = "box no"; el.textContent = `${p.grade}학년 ${p.classNumber}반 자료의 2시간 유효기간이 지났습니다. 시간표 프로그램에서 다시 보내 주세요.`; return; }
  el.className = "box ok";
  el.textContent = `받은 자료: ${p.grade}학년 ${p.classNumber}반 · ${p.startDate} ~ ${p.endDate} · ${p.lessons.length}칸 (${Math.ceil(left / 60000)}분 동안 사용 가능)`;
});

document.getElementById("upload").onclick = () => { chrome.tabs.create({ url: chrome.runtime.getURL("upload.html") }); window.close(); };
