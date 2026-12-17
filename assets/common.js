// 공통 헤더·푸터 (모든 페이지에서 사용)
(function () {
  var page = document.body.getAttribute("data-page") || "";
  var menus = [
    ["about", "about.html", "동호회 소개"],
    ["activities", "activities.html", "활동·프로젝트"],
    ["notice", "notice.html", "알림마당"],
    ["join", "join.html", "가입 신청"]
  ];
  var nav = menus.map(function (m) {
    return '<li><a href="' + m[1] + '"' + (m[0] === page ? ' class="active" aria-current="page"' : "") + ">" + m[2] + "</a></li>";
  }).join("");

  var header =
    '<a class="skip" href="#main">본문 바로가기</a>' +
    '<div class="masthead"><div class="container">' +
      '<span class="notice-mark"><i></i>이 누리집은 원 AI앱 개발 동호회의 공식 홈페이지입니다.</span>' +
      '<ul class="util-links"><li><a href="notice.html">공지사항</a></li><li><a href="#footer">찾아오시는 길</a></li></ul>' +
      '<ul class="util-links" id="auth-links"><li><a href="login.html">로그인</a></li><li><a href="signup.html">회원가입</a></li></ul>' +
    "</div></div>" +
    '<header class="header"><div class="container header-top">' +
      '<a class="brand" href="index.html"><img src="assets/logo.svg" width="48" height="48" alt="">' +
        '<span class="brand-text"><strong>원 AI앱 개발 동호회</strong><span>ONE AI APP DEVELOPERS CLUB</span></span></a>' +
      '<form class="header-search" role="search" onsubmit="return false;"><label class="sr-only" for="q">검색어</label>' +
        '<input id="q" type="search" placeholder="검색어를 입력하세요"><button type="submit">검색</button></form>' +
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="gnb">메뉴</button>' +
    "</div>" +
    '<nav class="gnb" id="gnb" aria-label="주 메뉴"><div class="container"><ul>' + nav + "</ul></div></nav></header>" +
    (page === "join" ? "" :
    '<div class="recruit-bar" role="note"><div class="container"><span class="badge">모집중</span>' +
      "<span>2027년 상반기 신규 회원 모집 · 2026.12.15 ~ 2027.01.09</span>" +
      '<a href="join.html">가입 신청하기</a></div></div>');

  var footer =
    '<footer class="footer" id="footer">' +
      '<div class="footer-links"><div class="container"><ul>' +
        '<li><a class="strong" href="#">개인정보처리방침</a></li><li><a href="#">이용약관</a></li><li><a href="rules.html">회칙</a></li><li><a href="join.html">가입 안내</a></li>' +
      "</ul></div></div>" +
      '<div class="container footer-body"><div>' +
        '<span class="brand-text"><strong>원 AI앱 개발 동호회</strong></span>' +
        "<address>모임 장소: (정기모임 장소를 입력하세요)<br>문의: (대표 이메일을 입력하세요) · 운영시간: 평일 19:00–22:00</address>" +
        '<p class="copy">© ' + new Date().getFullYear() + " ONE AI App Developers Club. All rights reserved.</p>" +
      "</div>" +
      '<p class="disclaimer">본 홈페이지는 AI 앱 개발에 관심 있는 사람들이 모인 민간 동호회의 운영 홈페이지이며, 정부 및 공공기관과 관련이 없습니다.</p>' +
    "</div></footer>";

  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;

  var toggle = document.querySelector(".menu-toggle");
  var gnb = document.getElementById("gnb");
  toggle.addEventListener("click", function () {
    var open = gnb.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
