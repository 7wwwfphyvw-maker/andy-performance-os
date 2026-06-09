"use client";

import { useEffect, useState } from "react";

export default function JournalPage() {
  const today = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState("");
  const [waist, setWaist] = useState("");
  const [calories, setCalories] = useState("");
  const [mood, setMood] = useState("");
  const [training, setTraining] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
  const saved = localStorage.getItem("journalEntries");

  if (!saved) return;

  const entries = JSON.parse(saved);

  const existingEntry = entries.find(
    (entry: any) => entry.date === date
  );

  if (existingEntry) {
    setWeight(existingEntry.weight || "");
    setWaist(existingEntry.waist || "");
    setCalories(existingEntry.calories || "");
    setMood(existingEntry.mood || "");
    setTraining(existingEntry.training || "");
    setNotes(existingEntry.notes || "");
  } else {
    setWeight("");
    setWaist("");
    setCalories("");
    setMood("");
    setTraining("");
    setNotes("");
  }
}, [date]);

  const saveEntry = () => {
    const saved = localStorage.getItem("journalEntries");

    let entries = saved ? JSON.parse(saved) : [];

    entries = entries.filter(
      (entry: any) => entry.date !== date
    );

    entries.push({
      date,
      weight,
      waist,
      calories,
      mood,
      training,
      notes,
    });

    localStorage.setItem(
      "journalEntries",
      JSON.stringify(entries)
    );

    alert("Journal enregistré ✅");
  };

  return (
    <div className="p-10 text-white">

      <h1 className="text-4xl font-bold mb-8">
        📖 Journal Quotidien
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-slate-900 p-6 rounded-2xl">

          <label className="block mb-2">
            Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <label className="block mb-2">
            Poids (kg)
          </label>

          <input
            type="number"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <label className="block mb-2">
            Tour de taille (cm)
          </label>

          <input
            type="number"
            step="0.1"
            value={waist}
            onChange={(e) => setWaist(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <label className="block mb-2">
            Calories
          </label>

          <input
            type="number"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
          />

        </div>

      </div>

      <div className="mt-6 bg-slate-900 p-6 rounded-2xl">

        <label className="block mb-2">
          Humeur
        </label>

        <input
          type="text"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          className="w-full bg-slate-800 p-3 rounded-xl"
          placeholder="Ex: Très motivé"
        />

      </div>

      <div className="mt-6 bg-slate-900 p-6 rounded-2xl">

        <label className="block mb-2">
          Entraînement
        </label>

        <textarea
          value={training}
          onChange={(e) => setTraining(e.target.value)}
          className="w-full bg-slate-800 p-3 rounded-xl h-32"
          placeholder="Musculation, course, marche..."
        />

      </div>

      <div className="mt-6 bg-slate-900 p-6 rounded-2xl">

        <label className="block mb-2">
          Notes
        </label>

        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full bg-slate-800 p-3 rounded-xl h-40"
          placeholder="Observations de la journée..."
        />

      </div>

      <button
        onClick={saveEntry}
        className="mt-8 bg-green-600 hover:bg-green-500 px-8 py-3 rounded-xl font-bold"
      >
        💾 Enregistrer la journée
      </button>

    </div>
  );
}