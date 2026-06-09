type Props = {
  startWeight: number;
  currentWeight: number;
  targetWeight: number;
};

export default function ProgressCard({
  startWeight,
  currentWeight,
  targetWeight,
}: Props) {

  const lost =
    startWeight - currentWeight;

  const totalToLose =
    startWeight - targetWeight;

  const progress =
    totalToLose > 0
      ? (lost / totalToLose) * 100
      : 0;

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        🎯 Progression
      </h2>

      <p>Départ : {startWeight} kg</p>

      <p>Actuel : {currentWeight} kg</p>

      <p>Objectif : {targetWeight} kg</p>

      <p className="mt-4">
        Perdu : {lost.toFixed(1)} kg
      </p>

      <p>
        Progression : {progress.toFixed(1)}%
      </p>

    </div>
  );
}