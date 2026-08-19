function Loader({ message = "Loading...", small = false }) {
  return (
    <div className={`loader ${small ? "loader--small" : ""}`} role="status" aria-live="polite">
      <span className="loader__spinner" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export default Loader;
