import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { request, post } from './lib/api.js';
import Home from './pages/Home.jsx';
import ReadingPage from './pages/ReadingPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import { BookOpen, Menu } from 'lucide-react';
import topics from './content/topics.json';
import LearnWithAI from './pages/LearnWithAI.jsx';
import AlternateHistory from './pages/AlternateHistory.jsx';
import PhilosophyDebate from './pages/PhilosophyDebate.jsx';
import QuizStudio from './pages/QuizStudio.jsx';
import PsychologyConversation from './pages/PsychologyConversation.jsx';
import ChessActivity from './pages/ChessActivity.jsx';
import MemoryHeist from './pages/MemoryHeist.jsx';
import InventLanguage from './pages/InventLanguage.jsx';
import LanguageMissions from './pages/LanguageMissions.jsx';

function ScrollToPage() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [checkingUser, setCheckingUser] = useState(true);
  const [accountError, setAccountError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    request('/api/auth/me', { signal: controller.signal })
      .then((data) => setUser(data.user))
      .catch(() => {})
      .finally(() => setCheckingUser(false));
    return () => controller.abort();
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname, location.hash]);

  async function logout() {
    try {
      await post('/api/auth/logout', {});
      setUser(null);
      setAccountError('');
      navigate('/');
    } catch (error) { setAccountError(error.message); }
  }

  return (
    <>
      <ScrollToPage />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" to="/" aria-label="MetaMind home"><span className="brand-icon"><BookOpen size={23} strokeWidth={1.8} aria-hidden="true" /></span>MetaMind<span className="brand-dot" aria-hidden="true">.</span></Link>
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}><Menu size={18} aria-hidden="true" />Menu</button>
          <nav id="main-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
            <NavLink to="/" end>Home</NavLink>
            <Link to="/#topics">Explore topics</Link>
            <NavLink to="/learn-with-ai" className="ai-learning-nav">
            
  Learn with AI
</NavLink>
            <NavLink to="/about">About</NavLink>
            <div className="account-nav">
              {checkingUser ? <span className="muted">Loading…</span> : user ? <>
                <span className="username">{user.username}</span>
                <button className="text-button" onClick={logout}>Log out</button>
              </> : <><NavLink to="/login">Log in</NavLink><Link className="button button-small" to="/register">Join MetaMind</Link></>}
            </div>
          </nav>
        </div>
      </header>
      {accountError && <p className="shell error" role="alert">{accountError}</p>}
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn-with-ai" element={<LearnWithAI />} />
          <Route
  path="/learn-with-ai/alternate-history"
  element={<AlternateHistory />}
/>
<Route
  path="/learn-with-ai/philosophy-debate"
  element={<PhilosophyDebate />}
/>
<Route
  path="/learn-with-ai/quiz"
  element={<QuizStudio />}
/>
<Route
  path="/learn-with-ai/psychology"
  element={<PsychologyConversation />}
/>
<Route
  path="/learn-with-ai/chess"
  element={<ChessActivity />}
  
/>
<Route
  path="/learn-with-ai/memory-heist"
  element={<MemoryHeist />}
/>
<Route
  path="/learn-with-ai/invent-language"
  element={<InventLanguage />}
/>
<Route
  path="/learn-with-ai/languages"
  element={<LanguageMissions />}
/>
          {topics.map((topic) => <Route key={topic.slug} path={`/${topic.slug}`} element={<ReadingPage topic={topic} />} />)}
          <Route path="/login" element={<AuthPage mode="login" onLogin={setUser} />} />
          <Route path="/register" element={<AuthPage mode="register" onLogin={setUser} />} />
          <Route path="*" element={<div className="shell missing-page"><h1>Page not found</h1><p>Choose a subject to continue exploring.</p><Link className="button" to="/#topics">Explore topics</Link></div>} />
        </Routes>
      </main>
      <footer className="site-footer"><div className="shell footer-inner"><Link className="brand" to="/"><span className="brand-icon"><BookOpen size={23} strokeWidth={1.8} aria-hidden="true" /></span>MetaMind.</Link><p>Keep asking questions.</p><Link to="/about">About this project</Link></div></footer>
      <ChatWidget key={user?.id ?? 'guest'} />
    </>
  );
}
