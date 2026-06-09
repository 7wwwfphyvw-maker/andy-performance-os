type Props = {
  currentWeight: number;
  startWeight: number;
  days: number;
};

export default function AndyScoreCard({
  currentWeight,
  startWeight,
  days,
}: Props) {

  let score = 0;

  const targetWeight = 85;

  const totalToLose =
    startWeight - targetWeight;

  const lost =
    startWeight - currentWeight;

  if (totalToLose > 0) {
    score += Math.min(
      30,
      (lost / totalToLose) * 30
    );
  }

  score += Math.min(
    25,
    days
  );

  const photos = JSON.parse(
    localStorage.getItem(
      "progressPhotos"
    ) || "[]"
  );

  score += Math.min(
    15,
    photos.length * 3
  );

  const marathon = JSON.parse(
    localStorage.getItem(
      "marathonData"
    ) || "{}"
  );

  if (marathon.weeklyKm) {
    score += Math.min(
      30,
      Number(
        marathon.weeklyKm
      )
    );
  }

  score = Math.round(score);

  let level = "Début";

  if (score >= 40)
    level = "Bon";

  if (score >= 70)
    level = "Très bon";

  if (score >= 90)
    level = "Excellent";

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        🏆 Andy Score
      </h2>

      <p className="text-5xl font-bold">
        {score}/100
      </p>

      <p className="mt-4 text-green-400 font-semibold">
        {level}
      </p>

    </div>
  );
}