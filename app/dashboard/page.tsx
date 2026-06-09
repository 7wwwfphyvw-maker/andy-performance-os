"use client";

import { useEffect, useState } from "react";

import GoalCard from "../components/GoalCard";
import AndyScoreCard from "../components/AndyScoreCard";
import WeightChart from "../components/WeightChart";
import ProgressCard from "../components/ProgressCard";
import HealthCard from "../components/HealthCard";
import StatsCard from "../components/StatsCard";
import ExportPdfButton from "../components/ExportPdfButton";

type Entry = {
  date: string;
  weight?: string;
  waist?: string;
  calories?: string;
  mood?: string;
  training?: string;
  notes?: string;
};

export default function DashboardPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [weight, setWeight] = useState("0");
  const [waist, setWaist] = useState("0");

  useEffect(() => {
    const history = JSON.parse(
      localStorage.getItem("journalEntries") || "[]"
    );

    setEntries(history);

    if (history.length > 0) {
      const sorted = [...history].sort(
        (a, b) =>
          new Date(b.date).getTime() -
          new Date(a.date).getTime()
      );

      setWeight(
        String(sorted[0].weight || "0")
      );

      setWaist(
        String(sorted[0].waist || "0")
      );
    }
  }, []);

  const chartData = [...entries]
    .filter(
      (e) =>
        e.weight &&
        !isNaN(Number(e.weight))
    )
    .sort(
      (a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime()
    )
    .map((e) => ({
      date: e.date,
      weight: Number(e.weight),
    }));

  const days = entries.length;

  const startWeight =
    chartData.length > 0
      ? chartData[0].weight
      : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        🏆 Andy OS Dashboard
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">
            ⚖️ Poids actuel
          </p>

          <h2 className="text-4xl font-bold">
            {weight} kg
          </h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">
            📏 Tour de taille
          </p>

          <h2 className="text-4xl font-bold">
            {waist} cm
          </h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">
            📅 Jours suivis
          </p>

          <h2 className="text-4xl font-bold">
            {days}
          </h2>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">
          <p className="text-slate-400">
            🎯 Objectif
          </p>

          <h2 className="text-4xl font-bold">
            85 kg
          </h2>
        </div>

      </div>

      <div className="grid xl:grid-cols-2 gap-6 mb-6">

        <WeightChart
          data={chartData}
        />

        <ProgressCard
          startWeight={startWeight}
          currentWeight={Number(weight)}
          targetWeight={85}
        />

      </div>

      <div className="grid xl:grid-cols-4 gap-6 mb-6">

        <HealthCard
          weight={Number(weight)}
        />

        <StatsCard
          startWeight={startWeight}
          currentWeight={Number(weight)}
          days={days}
        />

        <GoalCard
          startWeight={startWeight}
          currentWeight={Number(weight)}
          targetWeight={85}
        />

        <AndyScoreCard
          currentWeight={Number(weight)}
          startWeight={startWeight}
          days={days}
        />

      </div>

      <div className="mt-8">

        <ExportPdfButton
          weight={weight}
          waist={waist}
          days={days}
        />

      </div>

    </div>
  );
}