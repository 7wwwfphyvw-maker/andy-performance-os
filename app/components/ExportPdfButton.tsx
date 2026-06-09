"use client";

import { jsPDF } from "jspdf";

type Props = {
  weight: string;
  waist: string;
  days: number;
};

export default function ExportPdfButton({
  weight,
  waist,
  days,
}: Props) {
  const exportPdf = () => {
    const journalEntries = JSON.parse(
      localStorage.getItem("journalEntries") || "[]"
    );

    const marathonData = JSON.parse(
      localStorage.getItem("marathonData") || "{}"
    );

    const pdf = new jsPDF();

    pdf.setFontSize(22);
    pdf.text("Andy OS Report", 20, 20);

    pdf.setFontSize(12);
    pdf.text(
      `Date : ${new Date().toLocaleDateString()}`,
      20,
      35
    );

    pdf.text(
      `Poids actuel : ${weight} kg`,
      20,
      50
    );

    pdf.text(
      `Tour de taille : ${waist} cm`,
      20,
      60
    );

    pdf.text(
      `Jours suivis : ${days}`,
      20,
      70
    );

    pdf.text(
      "Historique recent",
      20,
      90
    );

    let y = 105;

    journalEntries
      .slice(-10)
      .reverse()
      .forEach((entry: any) => {
        pdf.text(
          `${entry.date} - ${entry.weight || "-"} kg`,
          20,
          y
        );

        y += 10;
      });

    y += 10;

    pdf.text("Marathon", 20, y);

    y += 15;

    pdf.text(
      `Km semaine : ${marathonData.weeklyKm || 0}`,
      20,
      y
    );

    y += 10;

    pdf.text(
      `Sortie longue : ${marathonData.longRun || 0} km`,
      20,
      y
    );

    y += 10;

    pdf.text(
      `Objectif semi : ${marathonData.semiGoal || "-"}`,
      20,
      y
    );

    y += 10;

    pdf.text(
      `Objectif marathon : ${marathonData.marathonGoal || "-"}`,
      20,
      y
    );

    pdf.save("andy-os-report.pdf");
  };

  return (
    <button
      onClick={exportPdf}
      className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl"
    >
      📄 Export PDF complet
    </button>
  );
}