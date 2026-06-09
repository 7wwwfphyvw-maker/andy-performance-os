"use client";

import { useEffect, useState } from "react";

type Entry = {
  date: string;
  weight?: string;
  waist?: string;
  calories?: string;
  mood?: string;
  training?: string;
  notes?: string;
};

export default function CalendarPage() {
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    const history = JSON.parse(
      localStorage.getItem("journalEntries") || "[]"
    );

    setEntries(history);
  }, []);

  const deleteEntry = (date: string) => {
    if (!confirm(`Supprimer l'entrée du ${date} ?`)) {
      return;
    }

    const updated = entries.filter(
      (entry) => entry.date !== date
    );

    setEntries(updated);

    localStorage.setItem(
      "journalEntries",
      JSON.stringify(updated)
    );
  };

  const sortedEntries = [...entries].sort(
    (a, b) =>
      new Date(b.date).getTime() -
      new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        📅 Historique
      </h1>

      <div className="space-y-4">

        {sortedEntries.length === 0 && (
          <div className="bg-slate-900 p-6 rounded-2xl">
            Aucune journée enregistrée.
          </div>
        )}

        {sortedEntries.map((entry) => (

          <div
            key={entry.date}
            className="bg-slate-900 p-6 rounded-2xl"
          >

            <h2 className="text-xl font-bold mb-4">
              {entry.date}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

              <div>
                <p className="text-slate-400">
                  ⚖️ Poids
                </p>

                <p>
                  {entry.weight || "-"} kg
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  📏 Tour de taille
                </p>

                <p>
                  {entry.waist || "-"} cm
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  🔥 Calories
                </p>

                <p>
                  {entry.calories || "-"}
                </p>
              </div>

            </div>

            <div className="mt-4">

              <p className="text-slate-400 mb-1">
                😊 Humeur
              </p>

              <p>
                {entry.mood || "-"}
              </p>

            </div>

            <div className="mt-4">

              <p className="text-slate-400 mb-1">
                🏃 Entraînement
              </p>

              <p>
                {entry.training || "-"}
              </p>

            </div>

            <div className="mt-4">

              <p className="text-slate-400 mb-1">
                📝 Notes
              </p>

              <p>
                {entry.notes || "-"}
              </p>

            </div>

            <button
              onClick={() => deleteEntry(entry.date)}
              className="mt-6 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-xl font-semibold"
            >
              🗑️ Supprimer cette journée
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}