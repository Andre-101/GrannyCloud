export default function Button({ children, type="button", loading=false, onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={"btn btn-primary" + (loading ? " is-loading" : "")}
      disabled={loading}
    >
      {loading ? "..." : children}
    </button>
  );
}
