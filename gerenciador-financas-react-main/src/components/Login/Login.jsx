import { useState } from "react";

export default function Login({ onLogin }) {
  const [user, setUser] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!user.trim()) return;
    onLogin(user);
  }
//atualização
  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          placeholder="Digite seu nome"
          value={user}
          onChange={e => setUser(e.target.value)}
        />
        <button>Entrar</button>
      </form>
    </div>
  );
}
