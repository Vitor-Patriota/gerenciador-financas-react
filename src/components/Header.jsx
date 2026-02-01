export default function Header({ user, onLogout }) {
  return (
    <header className="main-header">
      <span id="welcome-message" style={{ display: user ? 'block' : 'none' }}>
        Olá, {user}!
      </span>
      <h1>Gerenciador de Finanças</h1>
      <button
        id="btn-logout"
        onClick={onLogout}
        style={{ display: user ? 'block' : 'none' }}
      >
        Sair
      </button>
    </header>
  );
}
