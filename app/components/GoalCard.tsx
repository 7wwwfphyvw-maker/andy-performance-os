type Props = {
  startWeight: number;
  currentWeight: number;
  targetWeight: number;
};

export default function GoalCard({
  startWeight,
  currentWeight,
  targetWeight,
}: Props) {

  const total =
    startWeight - targetWeight;

  const achieved =
    startWeight - currentWeight;

  const progress =
    total > 0
      ? Math.min(
          100,
          (achieved / total) * 100
        )
      : 0;

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        🎯 Objectif Poids
      </h2>

      <p>
        Départ : {startWeight} kg
      </p>

      <p>
        Actuel : {currentWeight} kg
      </p>

      <p>
        Objectif : {targetWeight} kg
      </p>

      <div className="mt-4 w-full bg-slate-700 rounded-full h-5">

        <div
          className="bg-green-500 h-5 rounded-full"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

      <p className="mt-3 font-bold">
        {progress.toFixed(1)} %
      </p>

    </div>
  );
}