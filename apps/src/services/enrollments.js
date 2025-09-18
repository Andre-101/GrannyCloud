const KEY = "gc.enrollments"; // { [id]: true }

function read(){ try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function write(map){
  localStorage.setItem(KEY, JSON.stringify(map));
  emit();
}

export function isEnrolled(id){ return !!read()[id]; }

export function getEnrollments(){ return read(); }

export function unenroll(id) {
  const map = read();
  delete map[id];
  write(map);
  return false;
}

export function toggleEnroll(id){
  const map = read();
  map[id] = !map[id];
  if (!map[id]) delete map[id];
  write(map);
  return !!map[id];
}

// avisa a la UI que cambió algo de inscripciones
function emit(){
  window.dispatchEvent(new CustomEvent("gc:enroll", { detail: { map: read() } }));
}
