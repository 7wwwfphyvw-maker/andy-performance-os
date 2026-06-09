"use client";

import { useEffect, useState } from "react";

type PhotoEntry = {
  id: string;
  date: string;
  weight: string;
  image: string;
};

export default function PhotosPage() {
  const [photos, setPhotos] = useState<PhotoEntry[]>([]);
  const [weight, setWeight] = useState("");

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("progressPhotos") || "[]"
    );

    setPhotos(saved);
  }, []);

  const uploadPhoto = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const newPhoto = {
        id: Date.now().toString(),
        date: new Date()
          .toISOString()
          .split("T")[0],
        weight,
        image: reader.result as string,
      };

      const updated = [
        newPhoto,
        ...photos,
      ];

      setPhotos(updated);

      localStorage.setItem(
        "progressPhotos",
        JSON.stringify(updated)
      );
    };

    reader.readAsDataURL(file);
  };

  const deletePhoto = (id: string) => {
    const updated = photos.filter(
      (photo) => photo.id !== id
    );

    setPhotos(updated);

    localStorage.setItem(
      "progressPhotos",
      JSON.stringify(updated)
    );
  };

  return (
    <div className="p-10 text-white">

      <h1 className="text-4xl font-bold mb-8">
        📸 Photos d'évolution
      </h1>

      <div className="bg-slate-900 p-6 rounded-2xl mb-8">

        <div className="flex flex-col gap-4">

          <input
            type="number"
            placeholder="Poids"
            value={weight}
            onChange={(e) =>
              setWeight(e.target.value)
            }
            className="bg-slate-800 p-3 rounded-xl"
          />

          <input
            type="file"
            accept="image/*"
            onChange={uploadPhoto}
            className="bg-slate-800 p-3 rounded-xl"
          />

        </div>

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

        {photos.map((photo) => (

          <div
            key={photo.id}
            className="bg-slate-900 p-4 rounded-2xl"
          >

            <img
              src={photo.image}
              alt=""
              className="rounded-xl mb-4"
            />

            <p>
              📅 {photo.date}
            </p>

            <p>
              ⚖️ {photo.weight} kg
            </p>

            <button
              onClick={() =>
                deletePhoto(photo.id)
              }
              className="mt-4 bg-red-600 hover:bg-red-500 px-4 py-2 rounded-xl"
            >
              🗑️ Supprimer
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}