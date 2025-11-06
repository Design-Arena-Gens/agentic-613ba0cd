export const metadata = {
  title: 'Agentic Login',
  description: 'Simple login app for Vercel deploy'
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <a className="brand" href="/">Agentic</a>
          <nav>
            <a href="/login">Login</a>
            <a href="/dashboard">Dashboard</a>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">? {new Date().getFullYear()} Agentic</footer>
      </body>
    </html>
  );
}
