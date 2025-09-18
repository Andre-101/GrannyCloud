// web/src/services/auth.js
const KEY = "gc.user";
const SESSION_DAYS = 7;

const delay = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ".");

function now() { return Date.now(); }
function addDays(days) { return now() + days * 24 * 60 * 60 * 1000; }

export function getUserRaw() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export function getUser() {
  const u = getUserRaw();
  if (!u) return null;
  if (!u.exp || now() > u.exp) { // expirado
    localStorage.removeItem(KEY);
    return null;
  }
  return u;
}

// guarda el usuario completo (name/email)
export function setUser(user) {
  localStorage.setItem("gc.user", JSON.stringify(user));
}

export function updateUser(patch) {
  const cur = getUser() || {};
  const next = { ...cur, ...patch };
  setUser(next);
  return next;
}


export function isAuthenticated() {
  return !!getUser();
}

export async function login(name, password) {
  await delay(500);
  if (!name || !password) throw new Error("Completa los campos");
  const user = {
    name,
    email: `${slug(name)}@example.com`,
    exp: addDays(SESSION_DAYS)
  };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export async function register({ name, email, password, birth }) {
  await delay(600);
  if (!name || !email || !password) throw new Error("Completa los campos");
  const user = { name, email, birth: birth || "", exp: addDays(SESSION_DAYS) };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export function refreshSession() {
  const u = getUser();
  if (!u) return null;
  u.exp = addDays(SESSION_DAYS);
  localStorage.setItem(KEY, JSON.stringify(u));
  return u;
}

export function logout() {
  localStorage.removeItem(KEY);
}
