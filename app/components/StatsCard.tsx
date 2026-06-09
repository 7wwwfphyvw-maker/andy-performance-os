type Props = {
  startWeight: number;
  currentWeight: number;
  days: number;
};

export default function StatsCard({
  startWeight,
  currentWeight,
  days,
}: Props) {

  const lost =
    startWeight - currentWeight;

  const weeks =
    days > 0
      ? days / 7
      : 1;

  const weeklyLoss =
    lost > 0
      ? lost / weeks
      : 0;

  const remaining =
    currentWeight - 85;

  const estimatedWeeks =
    weeklyLoss > 0
      ? remaining / weeklyLoss
      : 0;

  let estimatedDate = "-";

  if (estimatedWeeks > 0) {

    const futureDate =
      new Date();

    futureDate.setDate(
      futureDate.getDate() +
      estimatedWeeks * 7
    );

    estimatedDate =
      futureDate.toLocaleDateString();
  }

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        📊 Statistiques
      </h2>

      <div className="space-y-3">

        <p>
          Départ :
          {" "}
          {startWeight} kg
        </p>

        <p>
          Actuel :
          {" "}
          {currentWeight} kg
        </p>

        <p>
          Perte totale :
          {" "}
          {lost.toFixed(1)} kg
        </p>

        <p>
          Perte moyenne :
          {" "}
          {weeklyLoss.toFixed(2)}
          {" "}
          kg/semaine
        </p>

        <p>
          Reste :
          {" "}
          {remaining.toFixed(1)}
          {" "}
          kg
        </p>

        <p>
          📅 Objectif estimé :
          {" "}
          {estimatedDate}
        </p>

      </div>

    </div>
  );
}