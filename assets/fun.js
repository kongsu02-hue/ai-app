// 메인 화면: 시연장
(function () {
  function $(id) { return document.getElementById(id); }
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }

  /* ---------- 시연장 ---------- */
  var grid = $("gallery-grid");
  if (grid) {
    var apps = window.APPS || [];
    var statusClass = { "출시": "done", "체험판": "open", "베타": "open", "개발중": "soon" };
    if (!apps.length) {
      grid.innerHTML =
        '<div class="gallery-empty">' +
          '<div class="gallery-empty-ico" aria-hidden="true">＋</div>' +
          "<strong>시연할 앱을 기다립니다</strong>" +
          "<p>회원이 만든 AI 앱을 이곳에 전시합니다. 앱 이름, 소개, 화면 이미지, 체험 링크를 운영진에게 보내 주세요.</p>" +
          '<a class="btn btn-navy" href="notice.html#exhibit">출품 안내 보기</a>' +
        "</div>";
    } else {
      grid.innerHTML = apps.map(function (a) {
        var st = a.status || "개발중";
        return '<article class="app-card">' +
          '<div class="app-thumb">' + (a.image ? '<img src="' + esc(a.image) + '" alt="' + esc(a.name) + ' 화면">' : '<span aria-hidden="true">' + esc((a.name || "?").charAt(0)) + "</span>") + "</div>" +
          '<div class="app-body">' +
            '<span class="status ' + (statusClass[st] || "soon") + '">' + esc(st) + "</span>" +
            "<h3>" + esc(a.name) + "</h3>" +
            (a.team ? '<p class="app-team">' + esc(a.team) + "</p>" : "") +
            "<p>" + esc(a.desc) + "</p>" +
            '<div class="app-tags">' + (a.tags || []).map(function (t) { return "<span>#" + esc(t) + "</span>"; }).join("") + "</div>" +
            (a.link ? '<a class="app-link" href="' + esc(a.link) + '" target="_blank" rel="noopener">시연 열기 ›</a>' : "") +
          "</div></article>";
      }).join("");
    }
  }

})();
