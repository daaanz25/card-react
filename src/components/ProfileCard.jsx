import { useState } from "react";
function ProfileCard({ nama, prodi, gambar, onFollowChange}) {
  const [isFollow, setIsFollow] = useState(false);

  const handleFollow = () => {
    const newState = !isFollow;
    setIsFollow(newState);

    onFollowChange(newState);
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-80 text-center hover:scale-105 transition duration-300">
      <img
        src={gambar}
        alt={nama}
        className="w-24 h-24 mx-auto rounded-full mb-4"
      />
      <h2 className="text-xl font-bold text-gray-800">{nama}</h2>
      <p className="text-gray-500 mb-4">{prodi}</p>

      <button
        onClick={handleFollow}
        className={`px-4 py-2 rounded-xl text-white font-semibold transition ${
          isFollow
            ? "bg-green-500 hover:bg-green-600"
            : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {isFollow ? "Following" : "Follow"}
      </button>
    </div>
  );
}

export default ProfileCard;
