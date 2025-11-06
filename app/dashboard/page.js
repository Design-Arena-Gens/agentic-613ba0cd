import Link from "next/link";
import { cookies } from "next/headers";

export default function DashboardPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("auth-token");
  const isAuthed = Boolean(token?.value);

  return (
    <div className="card">
      <h1>Dashboard</h1>
      {isAuthed ? (
        <p className="muted">You are logged in. Enjoy your stay!</p>
      ) : (
        <p className="muted">You are not authenticated. <Link href="/login">Login</Link></p>
      )}
      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <Link className="button secondary" href="/">Back Home</Link>
        <form action="/api/logout" method="post">
          <button className="button" type="submit">Logout</button>
        </form>
      </div>
    </div>
  );
}
