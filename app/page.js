export default function HomePage() {
  return (
    <div className="card">
      <h1>Welcome</h1>
      <p className="muted">A minimal Next.js login demo.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <a className="button" href="/login">Go to Login</a>
        <a className="button secondary" href="/dashboard">Open Dashboard</a>
      </div>
    </div>
  );
}
