import { useNavigate } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function BackFab({ position = "left" }) {
  const nav = useNavigate();
  return (
    <button
      className={`back-fab ${position}`}
      pressable
      onClick={() => nav(-1)}
      aria-label="Volver"
      type="button"
    >
      <Icon name="arrowLeft" />
    </button>
  );
}
