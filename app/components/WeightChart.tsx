"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  data: {
    date: string;
    weight: number;
  }[];
};

export default function WeightChart({ data }: Props) {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        📈 Évolution du poids
      </h2>

      <div className="h-80">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <LineChart data={data}>

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="weight"
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}