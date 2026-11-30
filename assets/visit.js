// 방문 집계(쿠키 없음, 개인정보 저장 없음): 페이지 보기·첫 방문·바깥 링크 누름을 날짜별 합계로만 보낸다.
// 받는 곳: jisoar-ops 저장소 visits/ (Cloudflare Worker + D1 jisoar-visits). 같은 파일이 studio.jisoar.com 에도 있다.
// 내 방문 빼기: 주소 끝에 ?nocount 를 붙여 한 번 열면 그 브라우저는 더 세지 않는다(?count 로 되돌림).
(function () {
  var END = "https://jisoar-visits.gsdist.workers.dev/v";
  try {
    if (/[?&]nocount\b/.test(location.search)) localStorage.setItem("jisoar-nocount", "1");
    if (/[?&]count\b/.test(location.search)) localStorage.removeItem("jisoar-nocount");
    if (localStorage.getItem("jisoar-nocount") || navigator.webdriver) return;
  } catch (e) { /* 저장소를 못 쓰는 브라우저는 그냥 센다 */ }

  function send(o) {
    var b = JSON.stringify(o);
    try { if (navigator.sendBeacon && navigator.sendBeacon(END, b)) return; } catch (e) {}
    try { fetch(END, { method: "POST", body: b, keepalive: true, mode: "no-cors" }).catch(function () {}); } catch (e) {}
  }
  function host(u) { try { return new URL(u, location.href).hostname; } catch (e) { return ""; } }

  var path = location.pathname, ref = host(document.referrer), here = location.hostname;
  var inside = ref === here;
  send({ k: "view", p: path, r: inside ? "internal" : ref });
  try {
    if (!inside && !sessionStorage.getItem("jisoar-v")) { sessionStorage.setItem("jisoar-v", "1"); send({ k: "visit", p: path, r: ref }); }
  } catch (e) {}

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "";
    var t = /^mailto:/i.test(h) ? "mail" : /^tel:/i.test(h) ? "tel" : host(a.href);
    if (t && t !== here) send({ k: "click", p: path, r: t });
  }, true);
})();
