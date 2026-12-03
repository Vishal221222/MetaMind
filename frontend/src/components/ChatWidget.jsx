import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import { X, Send, ArrowRight } from 'lucide-react';
import AiMark from './AiMark.jsx';
import { readChatStream } from '../lib/stream.js';

function newSessionId() {
  const fresh = crypto.randomUUID();
  try {
    const existing = sessionStorage.getItem('mm_session_id');
    if (existing) return existing;
    sessionStorage.setItem('mm_session_id', fresh);
  } catch { /* A private browser may disable session storage. */ }
  return fresh;
}

function SourceLink({ href, children }) {
  if (!href) return <span>{children}</span>;
  if (href.startsWith('/') && !href.startsWith('//')) return <Link to={href}>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sessionId] = useState(newSessionId);
  const input = useRef(null);
  const toggle = useRef(null);
  const log = useRef(null);
  const controller = useRef(null);

  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, open, error]);

  function close() { setOpen(false); toggle.current?.focus(); }

  async function submit(event) {
    event.preventDefault();
    const message = question.trim();
    if (!message || busy) return;
    const responseId = crypto.randomUUID();
    setMessages((items) => [...items, { id: crypto.randomUUID(), role: 'user', text: message }, { id: responseId, role: 'assistant', text: '' }]);
    setQuestion('');
    setError('');
    setBusy(true);
    controller.current = new AbortController();
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        signal: controller.current.signal,
        body: JSON.stringify({ message, session_id: sessionId }),
      });
      if (!response.ok) throw new Error('The tutor is unavailable. Please try again shortly.');
      if (!response.headers.get('content-type')?.includes('text/event-stream')) throw new Error('Could not connect to the tutor. Check that the backend is running.');
      await readChatStream(response.body, (token) => {
        setMessages((items) => items.map((item) => item.id === responseId ? { ...item, text: item.text + token } : item));
      });
    } catch (failure) {
      setError(failure.name === 'AbortError' ? 'Reply stopped.' : failure.message || 'Connection failed. Please try again.');
    } finally {
      setMessages((items) => items.filter((item) => item.id !== responseId || item.text));
      setBusy(false);
      input.current?.focus();
    }
  }

  return (
    <div className="chat-widget">
      {open && <section className="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title" onKeyDown={(event) => { if (event.key === 'Escape') close(); }}>
        <header className="chat-header"><AiMark /><div><h2 id="chat-title">Ask MetaMind</h2><p>Your AI learning companion</p></div><button className="close-chat" onClick={close} aria-label="Close chat"><X size={20} aria-hidden="true" /></button></header>
        <div className="chat-messages" ref={log} role="log" aria-live="polite" aria-relevant="additions text">
          {!messages.length && <div className="chat-intro"><AiMark className="welcome-mark" /><p>What would you like to understand?</p><p>Ask about a subject, a concept, or how two ideas connect.</p><button onClick={() => setQuestion('How are psychology and game theory connected?')}>How do psychology and game theory connect?<ArrowRight size={17} aria-hidden="true" /></button></div>}
          {messages.map((message) => <div className={`chat-message ${message.role}`} key={message.id}><span className="message-author">{message.role === 'user' ? 'You' : 'MetaMind'}</span>{message.text ? <ReactMarkdown skipHtml components={{ a: SourceLink }}>{message.text}</ReactMarkdown> : <p className="thinking">Thinking…</p>}</div>)}
          {error && <p className="error" role="alert">{error}</p>}
        </div>
        <form className="chat-form" onSubmit={submit}><label className="visually-hidden" htmlFor="chat-question">Your question</label><input id="chat-question" ref={input} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Ask a question…" maxLength={8000} autoComplete="off" required /><button className="button" type="submit" disabled={busy || !question.trim()} aria-label="Send"><Send size={18} aria-hidden="true" /><span className="visually-hidden">Send</span></button></form>
        {busy && <button className="stop-reply text-button" onClick={() => controller.current?.abort()}>Stop reply</button>}
      </section>}
      <button className="chat-toggle" ref={toggle} aria-expanded={open} aria-haspopup="dialog" onClick={() => open ? close() : setOpen(true)}><AiMark /><span>{open ? 'Close tutor' : 'Ask MetaMind'}</span>{open && <X size={17} aria-hidden="true" />}</button>
    </div>
  );
}
