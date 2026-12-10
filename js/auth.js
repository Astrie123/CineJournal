// Firebase keeps the real session. This copy lets pages read the user immediately.
const AUTH_SESSION_KEY = "cinejournal_current_user";
if (!firebase.apps.length) {
  firebase.initializeApp({
    apiKey: "AIzaSyCnWhWjXV_aUR3V1coE1fPmJ1UEhA7m0dc",
    authDomain: "wonder6-7cc49.firebaseapp.com",
    projectId: "wonder6-7cc49",
    appId: "1:478265573233:web:62941c5256a2bf46d280d0"
  });
}
const auth = firebase.auth();

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY));
}

function saveSession(user) {
  if (user) {
    const username = user.displayName || user.email.split("@")[0];
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ username, email: user.email }));
  } else {
    localStorage.removeItem(AUTH_SESSION_KEY);
  }
  updateAuthNav();
}

function authErrorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "An account with this email already exists.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-credential": "Invalid email or password.",
    "auth/user-not-found": "Invalid email or password.",
    "auth/wrong-password": "Invalid email or password.",
    "auth/too-many-requests": "Too many attempts. Please wait and try again.",
    "auth/operation-not-allowed": "Email/Password sign-in is not enabled in Firebase.",
    "auth/network-request-failed": "Network error. Check your connection."
  };
  return messages[error.code] || error.message;
}

async function registerUser(username, email, password) {
  try {
    const { user } = await auth.createUserWithEmailAndPassword(email.trim(), password);
    await user.updateProfile({ displayName: username.trim() });
    saveSession(user);
    return { ok: true };
  } catch (error) {
    return { ok: false, message: authErrorMessage(error) };
  }
}

async function loginUser(email, password) {
  try {
    const { user } = await auth.signInWithEmailAndPassword(email.trim(), password);
    saveSession(user);
    return { ok: true };
  } catch (error) {
    return { ok: false, message: authErrorMessage(error) };
  }
}

async function resetPassword(email) {
  try {
    await auth.sendPasswordResetEmail(email.trim());
    return { ok: true, message: "If that email has an account, a reset link is on its way. Check spam too." };
  } catch (error) {
    return { ok: false, message: authErrorMessage(error) };
  }
}

async function logoutUser() {
  await auth.signOut();
  localStorage.removeItem(AUTH_SESSION_KEY);
  window.location.href = "index.html";
}

function updateAuthNav() {
  const authSlot = document.getElementById("nav-auth-slot");
  if (!authSlot) return;

  const user = getCurrentUser();
  if (user) {
    authSlot.innerHTML = `
      <span class="nav-user-badge"></span>
      <a href="#" id="logout-link">Log Out</a>
    `;
    authSlot.querySelector(".nav-user-badge").textContent = "@" + user.username;
    document.getElementById("logout-link").addEventListener("click", e => {
      e.preventDefault();
      logoutUser();
    });
  } else {
    const isLoginPage = window.location.pathname.endsWith("login.html");
    authSlot.innerHTML = `<a href="login.html" class="${isLoginPage ? "active" : ""}">Log In</a>`;
  }
}

document.addEventListener("DOMContentLoaded", updateAuthNav);
auth.onAuthStateChanged(saveSession);

