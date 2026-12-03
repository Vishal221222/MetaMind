import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { post } from '../lib/api.js';

export default function AuthPage({ mode, onLogin }) {
  const registration = mode === 'register';
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState(false);
  useEffect(() => {
    setError('');
    document.title = `${registration ? 'Create account' : 'Log in'} | MetaMind`;
  }, [registration]);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const result = await post(`/api/auth/${mode}`, values);
      if (registration) {
        setCreated(true);
        navigate('/login');
      } else {
        onLogin(result.user);
        navigate('/');
      }
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="auth-layout shell"><section className="auth-panel">
      <Link className="back-link" to="/">← Back to MetaMind</Link>
      <h1>{registration ? 'Make room for curiosity.' : 'Welcome back.'}</h1>
      <p>{registration ? 'Create an account and start exploring the ideas that interest you.' : 'Log in to continue learning with MetaMind.'}</p>
      {created && !registration && <p className="notice" role="status">Your account is ready. Log in to get started.</p>}
      <form onSubmit={submit} key={mode}>
        {registration && <label htmlFor="username">Your name<input id="username" name="username" autoComplete="name" maxLength={100} required /></label>}
        <label htmlFor="email">Email address<input id="email" name="email" type="email" autoComplete="email" maxLength={150} required /></label>
        <label htmlFor="password">Password<input id="password" name="password" type="password" autoComplete={registration ? 'new-password' : 'current-password'} minLength={registration ? 8 : undefined} maxLength={1024} required /></label>
        {registration && <p className="field-help">Use at least 8 characters.</p>}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="button" type="submit" disabled={busy}>{busy ? 'Please wait…' : registration ? 'Create account' : 'Log in'}</button>
      </form>
      <p className="auth-switch">{registration ? 'Already have an account? ' : 'New to MetaMind? '}<Link to={registration ? '/login' : '/register'}>{registration ? 'Log in' : 'Create an account'}</Link></p>
    </section></div>
  );
}
