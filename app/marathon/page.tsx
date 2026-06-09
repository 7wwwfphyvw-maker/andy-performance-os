"use client";

import { useState } from "react";

export default function MarathonPage() {
  const [weeklyKm, setWeeklyKm] = useState("");
  const [longRun, setLongRun] = useState("");
  const [semiGoal, setSemiGoal] = useState("1h59");
  const [marathonGoal, setMarathonGoal] = useState("4h15");

  return (
    <div className="p-10 text-white">

      <h1 className="text-4xl font-bold mb-8">
        🏃 Marathon Amsterdam
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400 mb-2">
            Km cette semaine
          </p>

          <input
            type="number"
            value={weeklyKm}
            onChange={(e) => setWeeklyKm(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400 mb-2">
            Sortie longue
          </p>

          <input
            type="number"
            value={longRun}
            onChange={(e) => setLongRun(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400 mb-2">
            Objectif Semi
          </p>

          <input
            type="text"
            value={semiGoal}
            onChange={(e) => setSemiGoal(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400 mb-2">
            Objectif Amsterdam
          </p>

          <input
            type="text"
            value={marathonGoal}
            onChange={(e) => setMarathonGoal(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />
        </div>

      </div>

      <div className="mt-8 bg-slate-900 p-6 rounded-2xl">

        <h2 className="text-2xl font-bold mb-4">
          🎯 Résumé
        </h2>

        <div className="space-y-2">

          <p>
            Km semaine : {weeklyKm || 0}
          </p>

          <p>
            Sortie longue : {longRun || 0} km
          </p>

          <p>
            Objectif Semi : {semiGoal}
          </p>

          <p>
            Objectif Marathon : {marathonGoal}
          </p>

        </div>

      </div>

    </div>
  );
}