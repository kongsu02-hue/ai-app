// 메인 화면: 개발 앱 전시장 · 레크리에이션 · 행운권 추첨
(function () {
  function $(id) { return document.getElementById(id); }
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }
  function lines(text) { return text.split(/[\n,]/).map(function (s) { return s.trim(); }).filter(Boolean); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // 공정한 난수 (crypto 사용)
  function rand() {
    if (window.crypto && crypto.getRandomValues) { var u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] / 4294967296; }
    return Math.random();
  }

  /* ---------- 개발 앱 전시장 ---------- */
  var grid = $("gallery-grid");
  if (grid) {
    var apps = window.APPS || [];
    var statusClass = { "출시": "done", "베타": "open", "개발중": "soon" };
    if (!apps.length) {
      grid.innerHTML =
        '<div class="gallery-empty">' +
          '<div class="gallery-empty-ico" aria-hidden="true">＋</div>' +
          "<strong>첫 번째 작품을 기다립니다</strong>" +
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
            '<p class="app-team">' + esc(a.team) + "</p>" +
            "<p>" + esc(a.desc) + "</p>" +
            '<div class="app-tags">' + (a.tags || []).map(function (t) { return "<span>#" + esc(t) + "</span>"; }).join("") + "</div>" +
            (a.link ? '<a class="app-link" href="' + esc(a.link) + '" target="_blank" rel="noopener">체험하기 ›</a>' : "") +
          "</div></article>";
      }).join("");
    }
  }

  /* ---------- 레크리에이션: 탭 ---------- */
  document.querySelectorAll(".rec-tabs button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".rec-tabs button").forEach(function (b) { b.setAttribute("aria-selected", b === btn ? "true" : "false"); });
      document.querySelectorAll(".rec-panel").forEach(function (p) { p.hidden = p.id !== btn.getAttribute("aria-controls"); });
    });
  });

  /* ---------- 돌림판 ---------- */
  var canvas = $("wheel");
  if (canvas) {
    var ctx = canvas.getContext("2d");
    var colors = ["#0b2f5b", "#1d5fbf", "#3f7fd8", "#7fa9e6", "#c8102e", "#e0a100", "#2a8a4a", "#6d4bb8"];
    var angle = 0, spinning = false;
    var items = function () { var l = lines($("wheel-items").value); return l.length ? l : ["항목을 입력하세요"]; };

    var draw = function () {
      var list = items(), n = list.length, r = canvas.width / 2, step = 2 * Math.PI / n;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < n; i++) {
        var a0 = angle + i * step;
        ctx.beginPath(); ctx.moveTo(r, r); ctx.arc(r, r, r - 4, a0, a0 + step); ctx.closePath();
        ctx.fillStyle = colors[i % colors.length]; ctx.fill();
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.translate(r, r); ctx.rotate(a0 + step / 2);
        ctx.fillStyle = (i % colors.length === 3 || i % colors.length === 5) ? "#1e2124" : "#fff";
        ctx.font = "bold " + (n > 10 ? 14 : 18) + "px Pretendard, 'Malgun Gothic', sans-serif";
        ctx.textAlign = "right"; ctx.textBaseline = "middle";
        var label = list[i].length > 10 ? list[i].slice(0, 9) + "…" : list[i];
        ctx.fillText(label, r - 18, 0); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(r, r, 26, 0, 2 * Math.PI); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.strokeStyle = "#0b2f5b"; ctx.lineWidth = 3; ctx.stroke();
    };

    $("wheel-items").addEventListener("input", function () { if (!spinning) draw(); });
    $("wheel-spin").addEventListener("click", function () {
      if (spinning) return;
      var list = items(); if (list.length < 2) { $("wheel-result").textContent = "항목을 2개 이상 입력해 주세요."; return; }
      spinning = true; $("wheel-result").textContent = "돌아가는 중…";
      var start = angle, total = 2 * Math.PI * (5 + rand() * 3) + rand() * 2 * Math.PI, dur = 4200, t0 = performance.now();
      var tick = function (now) {
        var t = Math.min(1, (now - t0) / dur), ease = 1 - Math.pow(1 - t, 4);
        angle = start + total * ease; draw();
        if (t < 1) return requestAnimationFrame(tick);
        spinning = false;
        // 바늘은 위쪽(-90도)에 있음
        var step = 2 * Math.PI / list.length;
        var at = ((-Math.PI / 2 - angle) % (2 * Math.PI) + 4 * Math.PI) % (2 * Math.PI);
        $("wheel-result").innerHTML = "결과: <strong>" + esc(list[Math.floor(at / step)]) + "</strong>";
      };
      requestAnimationFrame(tick);
    });
    draw();
  }

  /* ---------- 팀 나누기 ---------- */
  var teamBtn = $("team-go");
  if (teamBtn) {
    teamBtn.addEventListener("click", function () {
      var names = lines($("team-names").value), n = parseInt($("team-count").value, 10) || 2, out = $("team-result");
      if (names.length < n) { out.innerHTML = '<p class="rec-warn">참가자 수가 팀 수보다 많아야 합니다.</p>'; return; }
      var teams = []; for (var i = 0; i < n; i++) teams.push([]);
      shuffle(names).forEach(function (nm, i) { teams[i % n].push(nm); });
      out.innerHTML = teams.map(function (t, i) {
        return '<div class="team-box"><h4>' + (i + 1) + "팀 <small>(" + t.length + "명)</small></h4><p>" + t.map(esc).join(", ") + "</p></div>";
      }).join("");
    });
  }

  /* ---------- 순서 정하기 ---------- */
  var orderBtn = $("order-go");
  if (orderBtn) {
    orderBtn.addEventListener("click", function () {
      var names = lines($("order-names").value), out = $("order-result");
      if (names.length < 2) { out.innerHTML = '<p class="rec-warn">2명 이상 입력해 주세요.</p>'; return; }
      out.innerHTML = "<ol class=\"order-list\">" + shuffle(names).map(function (nm) { return "<li>" + esc(nm) + "</li>"; }).join("") + "</ol>";
    });
  }

  /* ---------- 행운권 추첨 ---------- */
  var drawBtn = $("lucky-draw");
  if (drawBtn) {
    var KEY = "oneai-lucky-v1";
    var state = { winners: [] };
    try { state = JSON.parse(localStorage.getItem(KEY)) || state; } catch (e) {}
    var save = function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

    var modeInputs = document.querySelectorAll('input[name="lucky-mode"]');
    var syncMode = function () {
      var m = document.querySelector('input[name="lucky-mode"]:checked').value;
      $("lucky-range").hidden = m !== "range"; $("lucky-list").hidden = m !== "list";
    };
    modeInputs.forEach(function (r) { r.addEventListener("change", syncMode); }); syncMode();

    var pool = function () {
      var m = document.querySelector('input[name="lucky-mode"]:checked').value, all = [];
      if (m === "range") {
        var a = parseInt($("lucky-from").value, 10), b = parseInt($("lucky-to").value, 10);
        if (isNaN(a) || isNaN(b) || b < a) return null;
        if (b - a > 100000) return null;
        for (var i = a; i <= b; i++) all.push(String(i));
      } else { all = lines($("lucky-names").value); }
      var won = {}; state.winners.forEach(function (w) { won[w.v] = true; });
      return { all: all, left: all.filter(function (v) { return !won[v]; }) };
    };

    var renderHistory = function () {
      var h = $("lucky-history"), p0 = pool();
      $("lucky-left").textContent = p0 ? "남은 행운권 " + p0.left.length + "장" : "";
      if (!state.winners.length) { h.innerHTML = '<li class="empty">아직 당첨자가 없습니다.</li>'; return; }
      h.innerHTML = state.winners.map(function (w, i) {
        return "<li><span class=\"no\">" + (i + 1) + "</span><strong>" + esc(w.v) + "</strong>" + (w.prize ? "<em>" + esc(w.prize) + "</em>" : "") + "</li>";
      }).join("");
    };

    drawBtn.addEventListener("click", function () {
      var p = pool(), stage = $("lucky-stage"), cnt = Math.max(1, parseInt($("lucky-count").value, 10) || 1), prize = $("lucky-prize").value.trim();
      if (!p) { $("lucky-caption").textContent = "번호 범위를 확인해 주세요."; return; }
      if (!p.left.length) { $("lucky-caption").textContent = "남은 행운권이 없습니다. 범위를 늘리거나 기록을 초기화해 주세요."; return; }
      cnt = Math.min(cnt, p.left.length);
      drawBtn.disabled = true; stage.classList.add("rolling");
      var t0 = performance.now(), dur = 2600;
      var roll = function (now) {
        stage.textContent = p.left[Math.floor(rand() * p.left.length)];
        if (now - t0 < dur) return setTimeout(function () { requestAnimationFrame(roll); }, 45);
        var picks = shuffle(p.left).slice(0, cnt);
        picks.forEach(function (v) { state.winners.push({ v: v, prize: prize }); });
        save();
        stage.classList.remove("rolling");
        stage.innerHTML = picks.map(function (v) { return "<span>" + esc(v) + "</span>"; }).join("");
        $("lucky-caption").textContent = (prize ? prize + " " : "") + "당첨을 축하합니다!";
        drawBtn.disabled = false; renderHistory();
      };
      $("lucky-caption").textContent = "추첨 중…";
      requestAnimationFrame(roll);
    });

    $("lucky-reset").addEventListener("click", function () {
      if (!state.winners.length) return;
      state.winners = []; save(); renderHistory();
      $("lucky-stage").textContent = "?"; $("lucky-caption").textContent = "당첨 기록을 초기화했습니다.";
    });

    $("lucky-full").addEventListener("click", function () {
      var el = $("lucky");
      if (document.fullscreenElement) document.exitFullscreen();
      else if (el.requestFullscreen) el.requestFullscreen();
    });

    ["lucky-from", "lucky-to", "lucky-names"].forEach(function (id) { $(id).addEventListener("input", renderHistory); });
    renderHistory();
  }
})();
