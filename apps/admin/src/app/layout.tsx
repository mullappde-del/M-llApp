import Link from 'next/link';
import './globals.css';

const NAV = [
  { href: '/', label: 'Dashboard' },
  { href: '/categories', label: 'Kategorien' },
  { href: '/quiz-items', label: 'Quiz-Bilder' },
  { href: '/users', label: 'Benutzer' },
  { href: '/ai-scans', label: 'KI-Scans' },
  { href: '/schools', label: 'Schulen & Klassen' },
];

export const metadata = {
  title: 'MüllApp Admin',
  description: 'Admin panel for waste sorting education app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="antialiased">
        <div className="flex min-h-screen bg-zinc-50">
          <aside className="w-56 shrink-0 border-r border-zinc-200 bg-white p-4">
            <p className="mb-6 text-lg font-bold text-green-800">MüllApp Admin</p>
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-green-50 hover:text-green-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="flex-1 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
