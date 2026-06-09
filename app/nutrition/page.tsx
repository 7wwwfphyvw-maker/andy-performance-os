"use client";

import { useEffect, useState } from "react";

export default function NutritionPage() {
  const [calories, setCalories] = useState("");
  const [proteines, setProteines] = useState("");
  const [glucides, setGlucides] = useState("");
  const [lipides, setLipides] = useState("");
  const [eau, setEau] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("nutrition");

    if (saved) {
      const data = JSON.parse(saved);

      setCalories(data.calories || "");
      setProteines(data.proteines || "");
      setGlucides(data.glucides || "");
      setLipides(data.lipides || "");
      setEau(data.eau || "");
    }
  }, []);

  const saveData = () => {
    const data = {
      calories,
      proteines,
      glucides,
      lipides,
      eau,
    };

    localStorage.setItem("nutrition", JSON.stringify(data));

    alert("Nutrition enregistrée ✅");
  };

  return (
    <div className="p-10 text-white">

      <h1 className="text-4xl font-bold mb-8">
        🍽️ Nutrition
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-slate-900 p-6 rounded-2xl">
          <label className="block mb-2">
            Calories
          </label>

          <input
            type="number"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
            placeholder="2400"
          />
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <label className="block mb-2">
            Protéines (g)
          </label>

          <input
            type="number"
            value={proteines}
            onChange={(e) => setProteines(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
            placeholder="180"
          />
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <label className="block mb-2">
            Glucides (g)
          </label>

          <input
            type="number"
            value={glucides}
            onChange={(e) => setGlucides(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
            placeholder="220"
          />
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <label className="block mb-2">
            Lipides (g)
          </label>

          <input
            type="number"
            value={lipides}
            onChange={(e) => setLipides(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
            placeholder="70"
          />
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <label className="block mb-2">
            Eau (L)
          </label>

          <input
            type="number"
            step="0.1"
            value={eau}
            onChange={(e) => setEau(e.target.value)}
            className="w-full bg-slate-800 p-3 rounded-xl"
            placeholder="2.5"
          />
        </div>

      </div>

      <button
        onClick={saveData}
        className="mt-8 bg-green-600 hover:bg-green-500 px-6 py-3 rounded-xl font-bold"
      >
        💾 Enregistrer
      </button>

      <div className="mt-10 bg-slate-900 p-6 rounded-2xl">

        <h2 className="text-2xl font-bold mb-4">
          🎯 Objectifs quotidiens
        </h2>

        <div className="space-y-2 text-lg">

          <p>
            Calories : {calories || 0} / 2400 kcal
          </p>

          <p>
            Protéines : {proteines || 0} / 180 g
          </p>

          <p>
            Glucides : {glucides || 0} / 220 g
          </p>

          <p>
            Lipides : {lipides || 0} / 70 g
          </p>

          <p>
            Eau : {eau || 0} / 3 L
          </p>

        </div>

      </div>

    </div>
  );
}