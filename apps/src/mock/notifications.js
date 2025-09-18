// Tipos: "workshop" | "reminder" | "system"
const now = Date.now();

// Unas notificaciones de ejemplo; unread=true suma al badge
export default [
  { id: "n1", title: "TU TALLER ES EN 2 DÍAS", type: "workshop", unread: true,  ts: now - 1000 * 60 * 60 * 6, image: "https://picsum.photos/seed/taller2/800/600" },
  { id: "n2", title: "TU CHARLA ES HOY",       type: "reminder", unread: true,  ts: now - 1000 * 60 * 45,     image: "https://picsum.photos/seed/charla1/800/600" },
  { id: "n3", title: "Nueva actividad disponible", type: "system", unread: false, ts: now - 1000 * 60 * 60 * 24, image: "https://picsum.photos/seed/nueva/800/600" },
  { id: "n4", title: "Nuevo taller disponible", unread: true },
  { id: "n5", title: "Cambio de horario: Gimnasia", unread: true },
  { id: "n6", title: "Recordatorio: Club de lectura hoy", unread: false }
];
