// 방문 집계(쿠키 없음, 개인정보 저장 없음): 페이지 보기·첫 방문·바깥 링크 누름을 날짜별 합계로만 보낸다.
// 받는 곳: jisoar-ops 저장소 visits/ (Cloudflare Worker + D1 jisoar-visits). 같은 파일이 studio.jisoar.com 에도 있다.
// 내 방문 빼기: 주소 끝에 ?nocount 를 붙여 한 번 열면 그 브라우저는 더 세지 않는다(?count 로 되돌림).
// 인앱 브라우저가 리퍼러를 지우는 곳(스레드 등)은 링크에 ?from=threads 처럼 붙이면 그 이름으로 센다.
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
  // 빈 주소는 빈 값(new URL("", 현재주소)는 현재 호스트가 되므로 먼저 거른다). www 는 같은 사이트로 본다.
  function host(u) {
    if (!u) return "";
    try { return new URL(u, location.href).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }

  var path = location.pathname, here = location.hostname.replace(/^www\./, "");
  var tag = (location.search.match(/[?&]from=([a-z]{1,20})\b/) || [])[1] || "";
  var ref = host(document.referrer), inside = !!ref && ref === here;
  var src = inside ? "internal" : (ref || tag);
  send({ k: "view", p: path, r: src });
  try {
    if (!inside && !sessionStorage.getItem("jisoar-v")) { sessionStorage.setItem("jisoar-v", "1"); send({ k: "visit", p: path, r: src }); }
  } catch (e) {}

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "";
    var t = /^mailto:/i.test(h) ? "mail" : /^tel:/i.test(h) ? "tel" : host(a.href);
    if (t && t !== here) send({ k: "click", p: path, r: t });
  }, true);
})();
