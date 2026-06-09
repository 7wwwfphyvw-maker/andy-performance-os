import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-6">

      <h1 className="text-2xl font-bold mb-8 text-white">
        🏆 Andy OS
      </h1>

      <nav className="space-y-3">

        <Link
          href="/"
          className="block bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700"
        >
          🏠 Dashboard
        </Link>

        <Link
          href="/journal"
          className="block bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700"
        >
          📖 Journal
        </Link>

        <Link
          href="/nutrition"
          className="block bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700"
        >
          🍽️ Nutrition
        </Link>

        <Link
          href="/marathon"
          className="block bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700"
        >
          🏃 Marathon
        </Link>

        <Link
          href="/photos"
          className="block bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700"
        >
          📸 Photos
        </Link>
        <Link
  href="/calendar"
  className="block bg-slate-800 text-white p-3 rounded-xl hover:bg-slate-700"
>
  📅 Calendrier
</Link>

      </nav>

    </aside>
  );
}