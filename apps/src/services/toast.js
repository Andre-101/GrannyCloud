function emit(detail) {
  window.dispatchEvent(new CustomEvent("gc:toast", { detail }));
}

export function showToast({ message, type = "success", duration = 2600 }) {
  if (!message) return;
  emit({ id: Date.now() + Math.random(), message, type, duration });
}

export const toast = {
  success: (m, opt) => showToast({ ...opt, type: "success", message: m }),
  info:    (m, opt) => showToast({ ...opt, type: "info",    message: m }),
  error:   (m, opt) => showToast({ ...opt, type: "error",   message: m }),
};
