import { useEffect, useState } from 'react';
import './App.css';

const API_BASE =
  import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function Header() {
  return (
    <header className="app-header">
      <h1>React + Node DevOps Demo</h1>
      <p className="subtitle">
        A small demo showing frontend ↔ backend interaction
      </p>
    </header>
  );
}

function MessageCard({ message, loading, error }) {
  if (loading) {
    return (
      <div className="card message-card" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <div>Loading message…</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card message-card error" role="alert">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="card message-card">
      <p className="label">Backend message</p>
      <h2 className="message">{message || '(no message returned)'}</h2>
    </div>
  );
}

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();

    async function fetchMessage() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${API_BASE}/api/message`, {
          signal: ctrl.signal,
        });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        const data = await res.json();
        setMessage(data?.message ?? '');
      } catch (err) {
        if (err.name !== 'AbortError')
          setError(err.message || 'Failed to load message');
      } finally {
        setLoading(false);
      }
    }

    fetchMessage();
    return () => ctrl.abort();
  }, []);

  return (
    <main className="app-container">
      <Header />

      <section className="content">
        <MessageCard
          message={message}
          loading={loading}
          error={error}
        />

        <p className="note">
          Configure the API host with the <code>VITE_API_BASE</code>{' '}
          environment variable.
        </p>
      </section>

      <footer className="app-footer">
        Made with ❤️ — small DevOps demo
      </footer>
    </main>
  );
}

export default App;
