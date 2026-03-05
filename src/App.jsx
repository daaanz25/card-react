import { useState } from "react";
import muadzProfile from "./assets/muadz.jpg";
import damarProfile from "./assets/damaru.jpeg";
import "./App.css";
import "tailwindcss";
import ProfileCard from "./components/ProfileCard";
import { HeartPlus } from "lucide-react";

const dataMahasiswa = [
  {
    id: 1,
    nama: "Mu'adz Ibda",
    prodi: "Ilmu Komputer",
    gambar: muadzProfile,
  },
  {
    id: 2,
    nama: "Damar Kandi",
    prodi: "Ilmu Komputer",
    gambar: damarProfile,
  },
];

function App() {
  const [followingCount, setFollowingCount] = useState(0);

  const handleFollowChange = (isNowFollowing) => {
    if (isNowFollowing) {
      setFollowingCount((prev) => prev + 1);
    } else {
      setFollowingCount((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-010 flex flex-col justify-center items-center gap-6">
      <h1 className="text-2xl text-center font-bold mb-4">
        <HeartPlus />

        Following: {followingCount}
      </h1>

      <div className="flex items-center justify-center gap-6">
        {dataMahasiswa.map((item) => (
          <ProfileCard
            key={item.id}
            nama={item.nama}
            prodi={item.prodi}
            gambar={item.gambar}
            onFollowChange={handleFollowChange}
          />
        ))}
      </div>
      
    </div>
  );
}
export default App;

