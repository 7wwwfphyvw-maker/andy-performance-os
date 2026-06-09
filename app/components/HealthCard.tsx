type Props = {
  weight: number;
};

export default function HealthCard({
  weight,
}: Props) {

  const height = 1.85;

  const bmi =
    weight / (height * height);

  const bodyFat =
    Math.max(10, bmi * 1.2 - 10);

  const leanMass =
    weight * (1 - bodyFat / 100);

  const bmr =
    370 + 21.6 * leanMass;

  return (
    <div className="bg-slate-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-4">
        ❤️ Santé
      </h2>

      <div className="space-y-3">

        <p>
          IMC : {bmi.toFixed(1)}
        </p>

        <p>
          Masse grasse : {bodyFat.toFixed(1)} %
        </p>

        <p>
          Masse maigre : {leanMass.toFixed(1)} kg
        </p>

        <p>
          Métabolisme basal : {Math.round(bmr)} kcal
        </p>

      </div>

    </div>
  );
}