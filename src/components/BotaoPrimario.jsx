export default function BotaoPrimario({ children, onClick, disabled = false }) {
  return (
    <button
      type="button"
      className="botao botao-primario"
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
