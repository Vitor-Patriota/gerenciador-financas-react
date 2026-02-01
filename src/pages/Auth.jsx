import { useState } from 'react';

export default function Auth({ onLoginSuccess }) {
  const [activeForm, setActiveForm] = useState('login'); // login, register, forgot
  const [errors, setErrors] = useState({ login: '', register: '', forgot: '' });

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();
    const identifier = e.target.loginIdentifier.value;
    const password = e.target.loginPassword.value;

    const users = JSON.parse(localStorage.getItem('financasAppUsers')) || [];
    const user = users.find(
      (u) => (u.email === identifier || u.username === identifier) && u.password === password
    );

    if (user) {
      localStorage.setItem('financasAppCurrentUser', user.username);
      onLoginSuccess(user.username);
    } else {
      setErrors((prev) => ({ ...prev, login: 'Email, usuário ou senha inválidos.' }));
    }
  };

  // REGISTER
  const handleRegister = (e) => {
    e.preventDefault();
    const username = e.target.registerUsername.value;
    const email = e.target.registerEmail.value;
    const password = e.target.registerPassword.value;

    if (!username || !email || !password) {
      setErrors((prev) => ({ ...prev, register: 'Todos os campos são obrigatórios.' }));
      return;
    }

    let users = JSON.parse(localStorage.getItem('financasAppUsers')) || [];

    if (users.find((u) => u.username === username)) {
      setErrors((prev) => ({ ...prev, register: 'Este nome de usuário já existe.' }));
      return;
    }
    if (users.find((u) => u.email === email)) {
      setErrors((prev) => ({ ...prev, register: 'Este email já está em uso.' }));
      return;
    }

    users.push({ username, email, password });
    localStorage.setItem('financasAppUsers', JSON.stringify(users));

    alert('Usuário registrado com sucesso! Faça o login.');
    e.target.reset();
    setActiveForm('login');
    setErrors({ login: '', register: '', forgot: '' });
  };

  // FORGOT PASSWORD
  const handleForgotPassword = (e) => {
    e.preventDefault();
    const identifier = e.target.forgotIdentifier.value;
    const newPassword = e.target.forgotNewPassword.value;

    if (!identifier || !newPassword) {
      setErrors((prev) => ({ ...prev, forgot: 'Todos os campos são obrigatórios.' }));
      return;
    }

    let users = JSON.parse(localStorage.getItem('financasAppUsers')) || [];
    const userIndex = users.findIndex(
      (u) => u.email === identifier || u.username === identifier
    );

    if (userIndex > -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem('financasAppUsers', JSON.stringify(users));
      alert('Senha redefinida com sucesso! Faça o login com sua nova senha.');
      e.target.reset();
      setActiveForm('login');
      setErrors({ login: '', register: '', forgot: '' });
    } else {
      setErrors((prev) => ({ ...prev, forgot: 'Email ou Nome de Usuário não encontrado.' }));
    }
  };

  return (
    <header className="main-header">
      <h1>Gerenciador de Finanças</h1>
      <main className="login-container">
        {/* LOGIN FORM */}
        {activeForm === 'login' && (
          <form className="login-form" onSubmit={handleLogin}>
            <h2>Login</h2>
            <input
              type="text"
              name="loginIdentifier"
              placeholder="Email ou Nome de Usuário"
              required
            />
            <input
              type="password"
              name="loginPassword"
              placeholder="Senha"
              required
            />
            <p className="forgot-password-link">
              <span onClick={() => setActiveForm('forgot')}>Esqueceu a senha?</span>
            </p>
            <button type="submit">Entrar</button>
            <p id="login-error" style={{ color: 'var(--cor-perigo)' }}>
              {errors.login}
            </p>
            <p className="login-toggle">
              Não tem uma conta?{' '}
              <span onClick={() => { setActiveForm('register'); setErrors({ login: '', register: '', forgot: '' }); }}>
                Registre-se
              </span>
            </p>
          </form>
        )}

        {/* REGISTER FORM */}
        {activeForm === 'register' && (
          <form className="login-form" onSubmit={handleRegister}>
            <h2>Registro</h2>
            <input
              type="text"
              name="registerUsername"
              placeholder="Nome de Usuário"
              required
            />
            <input
              type="email"
              name="registerEmail"
              placeholder="Email"
              required
            />
            <input
              type="password"
              name="registerPassword"
              placeholder="Nova Senha"
              required
            />
            <button type="submit">Registrar</button>
            <p id="register-error" style={{ color: 'var(--cor-perigo)' }}>
              {errors.register}
            </p>
            <p className="login-toggle">
              Já tem uma conta?{' '}
              <span onClick={() => { setActiveForm('login'); setErrors({ login: '', register: '', forgot: '' }); }}>
                Faça Login
              </span>
            </p>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {activeForm === 'forgot' && (
          <form className="login-form" onSubmit={handleForgotPassword}>
            <h2>Redefinir Senha</h2>
            <p style={{ color: 'var(--cor-texto-secundario)', fontSize: '0.9em', textAlign: 'center', marginTop: '-15px' }}>
              Insira seu email ou nome de usuário e uma nova senha.
            </p>
            <input
              type="text"
              name="forgotIdentifier"
              placeholder="Email ou Nome de Usuário"
              required
            />
            <input
              type="password"
              name="forgotNewPassword"
              placeholder="Sua Nova Senha"
              required
            />
            <button type="submit">Redefinir Senha</button>
            <p id="forgot-error" style={{ color: 'var(--cor-perigo)' }}>
              {errors.forgot}
            </p>
            <p className="login-toggle">
              <span onClick={() => { setActiveForm('login'); setErrors({ login: '', register: '', forgot: '' }); }}>
                Voltar para Login
              </span>
            </p>
          </form>
        )}
      </main>
    </header>
  );
}
