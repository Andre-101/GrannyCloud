const KEY = "gc.notifications";

/* Seed inicial desde mock si no hay datos */
function ensureSeed() {
  try {
    const cur = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(cur)) return;
  } catch {}
  import("../mock/notifications.js").then(m => {
    localStorage.setItem(KEY, JSON.stringify(m.default));
    emit();
  });
}
ensureSeed();

function readArr() {
  try {
    const a = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(a) ? a : [];
  } catch { return []; }
}
function writeArr(arr) {
  localStorage.setItem(KEY, JSON.stringify(arr));
  emit();
}

/* API pública */
export function readAll() {
  return readArr().slice().sort((a,b) => (b.ts||0) - (a.ts||0));
}
export function getUnreadCount() {
  return readArr().filter(n => n.unread).length;
}
export function markAllRead() {
  const a = readArr().map(n => ({ ...n, unread: false }));
  writeArr(a);
  return 0;
}
export function clearAll() {
  writeArr([]);
}
export function markOneRead(id) {
  const a = readArr().map(n => n.id === id ? { ...n, unread:false } : n);
  writeArr(a);
}
export function removeOne(id) {
  const a = readArr().filter(n => n.id !== id);
  writeArr(a);
}
export function pushNotification({ title, image, type = "system", unread = true }) {
  const a = readArr();
  const item = { id: `n_${Date.now()}`, title: title || "Notificación", image: image || "", type, unread, ts: Date.now() };
  a.unshift(item);
  writeArr(a);
  return item;
}

/* Evento para refrescar badge */
function emit() {
  const count = getUnreadCount();
  window.dispatchEvent(new CustomEvent("gc:notify", { detail: { unread: count } }));
}
