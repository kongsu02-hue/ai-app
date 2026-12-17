// 회원가입·로그인 (Firebase Authentication)
import { firebaseConfig } from "./firebase-config.js";

const SDK = "https://www.gstatic.com/firebasejs/13.5.1/";
let auth = null;
let fb = null;

const ERRORS = {
  "auth/email-already-in-use": "이미 가입된 이메일입니다. 로그인해 주세요.",
  "auth/invalid-email": "이메일 형식이 올바르지 않습니다.",
  "auth/weak-password": "비밀번호는 6자 이상으로 입력해 주세요.",
  "auth/invalid-credential": "이메일 또는 비밀번호가 올바르지 않습니다.",
  "auth/wrong-password": "이메일 또는 비밀번호가 올바르지 않습니다.",
  "auth/user-not-found": "이메일 또는 비밀번호가 올바르지 않습니다.",
  "auth/too-many-requests": "시도 횟수가 많아 잠시 제한되었습니다. 잠시 후 다시 시도해 주세요.",
  "auth/popup-closed-by-user": "구글 로그인 창이 닫혔습니다.",
  "auth/network-request-failed": "네트워크 연결을 확인해 주세요.",
  "auth/unauthorized-domain": "이 주소에서는 로그인이 허용되지 않았습니다. 관리자에게 문의해 주세요."
};
const msgOf = (e) => ERRORS[e && e.code] || "처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.";

function show(el, text, ok) {
  if (!el) return;
  el.textContent = text;
  el.style.color = ok ? "#1e7b34" : "#c8102e";
}

// 상단 링크(로그인/회원가입 ↔ 이름/로그아웃) 갱신
function renderUtil(user) {
  const box = document.getElementById("auth-links");
  if (!box) return;
  if (user) {
    const name = user.displayName || user.email;
    box.innerHTML = '<li><a href="mypage.html"><strong></strong>님</a></li><li><a href="#" id="logout-link">로그아웃</a></li>';
    box.querySelector("strong").textContent = name;
    document.getElementById("logout-link").addEventListener("click", async (e) => {
      e.preventDefault();
      await fb.signOut(auth);
      location.href = "index.html";
    });
  } else {
    box.innerHTML = '<li><a href="login.html">로그인</a></li><li><a href="signup.html">회원가입</a></li>';
  }
}

function disableForms() {
  document.querySelectorAll("[data-auth-form] button, [data-auth-form] input").forEach((el) => (el.disabled = true));
  document.querySelectorAll("[data-auth-msg]").forEach((el) =>
    show(el, "로그인 기능을 준비하고 있습니다. (관리자: assets/firebase-config.js 설정 필요)", false));
}

function nextUrl() {
  const n = new URLSearchParams(location.search).get("next");
  return n && /^[a-z]+\.html$/.test(n) ? n : "mypage.html";
}

async function init() {
  renderUtil(null);
  if (!firebaseConfig) { disableForms(); onPage(null); return; }

  const [{ initializeApp }, a] = await Promise.all([
    import(SDK + "firebase-app.js"),
    import(SDK + "firebase-auth.js")
  ]);
  fb = a;
  auth = a.getAuth(initializeApp(firebaseConfig));
  auth.languageCode = "ko";

  bindForms();
  a.onAuthStateChanged(auth, (user) => { renderUtil(user); onPage(user); });
}

function bindForms() {
  const google = async (msg) => {
    try {
      await fb.signInWithPopup(auth, new fb.GoogleAuthProvider());
      location.href = nextUrl();
    } catch (e) { show(msg, msgOf(e)); }
  };

  const signup = document.getElementById("signup-form");
  if (signup) {
    const msg = signup.querySelector("[data-auth-msg]");
    signup.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = signup.elements;
      if (!signup.checkValidity()) return show(msg, "필수 항목(*)을 모두 입력하고 약관에 동의해 주세요.");
      if (f.password.value !== f.password2.value) return show(msg, "비밀번호가 서로 다릅니다.");
      try {
        const cred = await fb.createUserWithEmailAndPassword(auth, f.email.value.trim(), f.password.value);
        await fb.updateProfile(cred.user, { displayName: f.name.value.trim() });
        location.href = "mypage.html?welcome=1";
      } catch (err) { show(msg, msgOf(err)); }
    });
    signup.querySelector("[data-google]").addEventListener("click", () => google(msg));
  }

  const login = document.getElementById("login-form");
  if (login) {
    const msg = login.querySelector("[data-auth-msg]");
    login.addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = login.elements;
      if (!login.checkValidity()) return show(msg, "이메일과 비밀번호를 입력해 주세요.");
      try {
        await fb.signInWithEmailAndPassword(auth, f.email.value.trim(), f.password.value);
        location.href = nextUrl();
      } catch (err) { show(msg, msgOf(err)); }
    });
    login.querySelector("[data-google]").addEventListener("click", () => google(msg));
    login.querySelector("#reset-link").addEventListener("click", async (e) => {
      e.preventDefault();
      const email = login.elements.email.value.trim();
      if (!email) return show(msg, "비밀번호를 재설정할 이메일을 먼저 입력해 주세요.");
      try {
        await fb.sendPasswordResetEmail(auth, email);
        show(msg, "비밀번호 재설정 메일을 보냈습니다. 메일함을 확인해 주세요.", true);
      } catch (err) { show(msg, msgOf(err)); }
    });
  }
}

// 페이지별 처리
function onPage(user) {
  const page = document.body.getAttribute("data-page");

  if (page === "mypage") {
    if (firebaseConfig && !user) { location.href = "login.html?next=mypage.html"; return; }
    if (!user) return;
    document.getElementById("my-name").textContent = user.displayName || "-";
    document.getElementById("my-email").textContent = user.email || "-";
    document.getElementById("my-since").textContent = new Date(user.metadata.creationTime).toLocaleDateString("ko-KR");
    document.getElementById("my-provider").textContent =
      user.providerData.some((p) => p.providerId === "google.com") ? "구글 계정" : "이메일";
    if (new URLSearchParams(location.search).get("welcome")) {
      show(document.getElementById("welcome"), "회원가입을 환영합니다! 동호회 활동을 원하시면 가입 신청서도 제출해 주세요.", true);
    }
    document.getElementById("logout-btn").onclick = async () => { await fb.signOut(auth); location.href = "index.html"; };
  }

  if ((page === "login" || page === "signup") && user) location.href = nextUrl();

  // 가입 신청서에 회원 정보 미리 채우기
  if (page === "join" && user) {
    const n = document.getElementById("name"), m = document.getElementById("email");
    if (n && !n.value) n.value = user.displayName || "";
    if (m && !m.value) m.value = user.email || "";
  }
}

init().catch((e) => { console.error(e); disableForms(); });
