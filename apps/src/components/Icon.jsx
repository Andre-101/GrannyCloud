// web/src/components/Icon.jsx
export default function Icon({ name, size = 24, strokeWidth = 2.2, ...props }) {
  // Atributos comunes para TODAS las rutas (mismo grosor y estilo)
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    vectorEffect: "non-scaling-stroke",
  };

  // Helper: crea un <svg> 24x24 con el contenido que pases
  const svg = (children) => (
    <svg width={size} height={size} viewBox="0 0 24 24" {...props}>
      {children}
    </svg>
  );

  switch (name) {
    /* ====== navegación / UI ====== */
    case "menu":
      return svg(<path {...common} d="M3 6h18M3 12h18M3 18h18" />);
    case "close":
      return svg(<path {...common} d="M18 6 6 18M6 6l12 12" />);
    case "arrowLeft":
      return svg(<path {...common} d="M15 18l-6-6 6-6" />);
    case "home":
      return svg(
        <>
          <path {...common} d="M3 10.5 12 3l9 7.5" />
          <path {...common} d="M5 10v10a1 1 0 0 0 1 1h4v-7h4v7h4a1 1 0 0 0 1-1V10" />
        </>
      );
    case "settings":
      return svg(
        <>
          {/* 6 dientes tipo engranaje */}
          <path
            {...common}
            d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5v.2a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H4a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 8 4.3l.1.1a1.7 1.7 0 0 0 1.8.3h.2a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1A2 2 0 1 1 20 8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.2a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1z"
          />
          {/* núcleo */}
          <circle {...common} cx="12" cy="12" r="3" />
        </>
      );
    case "user":
      return svg(
        <>
          <circle {...common} cx="12" cy="7.5" r="4" />
          <path {...common} d="M20 21a8 8 0 0 0-16 0" />
        </>
      );
    case "logout":
      return svg(
        <>
          <path {...common} d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path {...common} d="M16 17l5-5-5-5" />
          <path {...common} d="M21 12H9" />
        </>
      );

    /* ====== acciones ====== */
    case "phone":
      return svg(
        <path
          {...common}
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 4.2 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.86.3 1.7.54 2.5a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l.67-1.15a2 2 0 0 1 2.11-.45c.8.24 1.64.42 2.5.54A2 2 0 0 1 22 16.92z"
        />
      );
    case "mic":
      return svg(
        <>
          <path {...common} d="M12 1a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V4a3 3 0 0 1 3-3z" />
          <path {...common} d="M19 10a7 7 0 0 1-14 0" />
          <path {...common} d="M12 17v6" />
        </>
      );
    case "video":
      return svg(
        <>
          <rect {...common} x="2" y="5" width="15" height="14" rx="2" />
          <path {...common} d="M23 7l-6 4.5L23 16V7z" />
        </>
      );
    case "plus":
      return svg(<path {...common} d="M12 5v14M5 12h14" />);
    case "check":
      return svg(<path {...common} d="M20 6 9 17l-5-5" />);
    case "bell":
      return svg(
        <>
          <path {...common} d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path {...common} d="M13.73 21a2 2 0 0 1-3.46 0" />
        </>
      );

    /* ====== rating/medios ====== */
    case "star": // contorno
      return svg(
        <path
          {...common}
          d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"
        />
      );
    case "starFill": // rellena
      return svg(
        <path
          d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21z"
          fill="currentColor"
          stroke="none"
        />
      );
    case "image":
      return svg(
        <>
          <rect {...common} x="3" y="5" width="18" height="14" rx="2" />
          <path {...common} d="M8.5 12.5l2.5 2.5 3.5-4.5 4.5 6" />
          <circle {...common} cx="8" cy="9" r="1.5" />
        </>
      );

    /* ====== tema ====== */
    case "moon":
      return svg(<path {...common} d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />);

    /* ====== notificaciones ====== */
    case "calendar":
      return svg(
        <>
          <rect {...common} x="3" y="5" width="18" height="16" rx="2" />
          <path {...common} d="M16 3v4M8 3v4M3 11h18" />
        </>
      );
    case "bellDot": // campana con puntito de notificación
      return svg(
        <>
          {/* campana */}
          <path {...common} d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path {...common} d="M13.73 21a2 2 0 0 1-3.46 0" />
          {/* dot */}
          <circle fill="currentColor" cx="19" cy="7" r="2.4" />
        </>
      );
    case "megaphone":
      return svg(
        <>
          {/* cuerpo del megáfono */}
          <path {...common} d="M3 11l18-5v12L3 13z" />
          {/* mango */}
          <path {...common} d="M11 12.5v6.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7" />
        </>
      );

    /* ====== fallback ====== */
    default:
      return svg(<circle {...common} cx="12" cy="12" r="10" />);
  }
}
