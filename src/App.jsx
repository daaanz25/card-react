import { useState } from "react";
import reactLogo from "./assets/muadz.jpg";
import "./App.css";
import "tailwindcss";
import ProfileCard from "./components/ProfileCard";
const dataMahasiswa = [
  {
    id: 1,
    nama: "Mu'adz Ibda",
    prodi: "Ilmu Komputer",
    gambar: reactLogo,
  },
  {
    id: 2,
    nama: "Damar Kandi",
    prodi: "Ilmu Komputer",
    gambar: "https://i.pravatar.cc/150?img=2",
  },
];
function App() {
  return (
    <div className="min-h-screen bg-gray-010 flex items-center justify-center grid-cols-1 md:grid-cols-2 gap-6">
      {dataMahasiswa.map((item) => (
        <ProfileCard
          key={item.id}
          nama={item.nama}
          prodi={item.prodi}
          gambar={item.gambar}
        />
      ))}
    </div>
  );
}
export default App;
