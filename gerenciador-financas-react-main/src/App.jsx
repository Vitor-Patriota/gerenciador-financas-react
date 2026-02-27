import { useState } from 'react';
import Auth from './pages/Auth';
import AppHome from './pages/AppHome';

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem('financasAppCurrentUser') || null;
  });

  return currentUser ? (
    <AppHome user={currentUser} onLogout={() => setCurrentUser(null)} />
  ) : (
    <Auth onLoginSuccess={setCurrentUser} />
  );
}
