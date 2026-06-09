"use client";

import { useEffect, useState } from "react";

import WeightChart from "./components/WeightChart";
import ProgressCard from "./components/ProgressCard";
import HealthCard from "./components/HealthCard";
import { getLatestEntry } from "./lib/stats";
import { getJournalEntries } from "./lib/storage";

export default function Home() {
  const [weight, setWeight] = useState("0");
  const [waist, setWaist] = useState("0");
  const [days, setDays] = useState(0);

  const [chartData, setChartData] = useState<
    {
      date: string;
      weight: number;
    }[]
  >([]);

  const [startWeight, setStartWeight] = useState(0);

  useEffect(() => {
    const latest = getLatestEntry();

    if (latest) {
      setWeight(latest.weight || "0");
      setWaist(latest.waist || "0");
    }

    const entries = getJournalEntries();

    setDays(entries.length);

    const sorted = [...entries].sort(
      (a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime()
    );

    const chart = sorted
      .filter((e) => e.weight)
      .map((e) => ({
        date: e.date,
        weight: Number(e.weight),
      }));

    setChartData(chart);

    if (chart.length > 0) {
      setStartWeight(chart[0].weight);
    }
  }, []);

  return (
    <div className="p-10 text-white">

      <div className="mb-8 bg-slate-900 rounded-2xl p-6">

        <div className="flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold">
              Andy Performance OS
            </h1>

            <p className="text-slate-400">
              Objectif : 85 kg • Marathon Amsterdam
            </p>
          </div>

          <div className="text-right">

            <p className="text-slate-400">
              Poids actuel
            </p>

            <p className="text-3xl font-bold">
              {weight} kg
            </p>

          </div>

        </div>

      </div>

      <h2 className="text-4xl font-bold mb-8">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-slate-900 p-6 rounded-2xl">

          <p className="text-slate-400">
            Poids
          </p>

          <h3 className="text-4xl font-bold">
            {weight} kg
          </h3>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <p className="text-slate-400">
            Objectif
          </p>

          <h3 className="text-4xl font-bold">
            85 kg
          </h3>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <p className="text-slate-400">
            Tour de taille
          </p>

          <h3 className="text-4xl font-bold">
            {waist} cm
          </h3>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl">

          <p className="text-slate-400">
            Jours suivis
          </p>

          <h3 className="text-4xl font-bold">
            {days}
          </h3>

        </div>

      </div>

<div className="mt-10 grid xl:grid-cols-3 gap-6">
  <HealthCard
  weight={Number(weight)}
/>
        <WeightChart data={chartData} />

        <ProgressCard
          startWeight={startWeight}
          currentWeight={Number(weight)}
          targetWeight={85}
        />

      </div>

    </div>
  );
}