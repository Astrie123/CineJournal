const AUTH_USERS_KEY = "cinejournal_users";
const AUTH_SESSION_KEY = "cinejournal_current_user";

function getUsers() {
  return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || [];
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY));
}

function registerUser(username, email, password) {
  const users = getUsers();
  const cleanUser = username.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (users.some(u => u.email === cleanEmail)) {
    return { ok: false, message: "An account with this email already exists." };
  }
  if (users.some(u => u.username.toLowerCase() === cleanUser.toLowerCase())) {
    return { ok: false, message: "That username is already taken." };
  }

  const newUser = { username: cleanUser, email: cleanEmail, password };
  users.push(newUser);
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify({ username: cleanUser, email: cleanEmail }));
  return { ok: true };
}

function loginUser(identifier, password) {
  const users = getUsers();
  const key = identifier.trim().toLowerCase();
  const match = users.find(
    u => (u.email === key || u.username.toLowerCase() === key) && u.password === password
  );

  if (!match) {
    return { ok: false, message: "Invalid username/email or password." };
  }

  localStorage.setItem(
    AUTH_SESSION_KEY,
    JSON.stringify({ username: match.username, email: match.email })
  );
  return { ok: true };
}

function logoutUser() {
  localStorage.removeItem(AUTH_SESSION_KEY);
  window.location.href = "index.html";
}

function updateAuthNav() {
  const authSlot = document.getElementById("nav-auth-slot");
  if (!authSlot) return;

  const user = getCurrentUser();
  if (user) {
    authSlot.innerHTML = `
      <span class="nav-user-badge">@${user.username}</span>
      <a href="#" id="logout-link">Log Out</a>
    `;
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

function resetPassword(identifier, newPassword) {
  const users = getUsers();
  const key = identifier.trim().toLowerCase();
  const idx = users.findIndex(
    u => u.email === key || u.username.toLowerCase() === key
  );

  if (idx === -1) {
    return { ok: false, message: "No account found with that username or email." };
  }

  users[idx].password = newPassword;
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
  return { ok: true, message: "Password updated! You can log in with your new password now." };
}
