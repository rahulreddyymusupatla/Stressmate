import { useState } from "react";

const songs = [

  // TELUGU
  {
    title: "Samajavaragamana (Relax)",
    lang: "Telugu",
    url: "https://www.youtube.com/embed/VuG7ge_8I2Y"
  },
  {
    title: "Inkem Inkem Kavale",
    lang: "Telugu",
    url: "https://www.youtube.com/embed/9T3i0b5x7w0"
  },

  // HINDI
  {
    title: "Raabta",
    lang: "Hindi",
    url: "https://www.youtube.com/embed/zlt38OOqwDc"
  },
  {
    title: "Tum Hi Ho",
    lang: "Hindi",
    url: "https://www.youtube.com/embed/Umqb9KENgmk"
  },

  // ENGLISH
  {
    title: "Perfect – Ed Sheeran",
    lang: "English",
    url: "https://www.youtube.com/embed/2Vv-BfVoq4g"
  },
  {
    title: "Let Her Go – Passenger",
    lang: "English",
    url: "https://www.youtube.com/embed/RBumgq5yVrA"
  }

];

export default function RelaxMusic(){

  const [current,setCurrent]=useState(songs[0]);
  const [filter,setFilter]=useState("All");

  const filteredSongs =
    filter === "All"
      ? songs
      : songs.filter((s)=>s.lang === filter);

  return(

    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-green-50 to-yellow-50 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        Relax Music Player
      </h1>

      {/* Language Filter */}
      <div className="flex justify-center gap-4 mb-8">

        {["All","Telugu","Hindi","English"].map((lang)=>(
          <button
            key={lang}
            onClick={()=>setFilter(lang)}
            className="px-4 py-2 bg-purple-500 text-white rounded"
          >
            {lang}
          </button>
        ))}

      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">

        {/* PLAYER */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            Now Playing
          </h2>

          <p className="mb-4">{current.title}</p>

          <iframe
            width="100%"
            height="250"
            src={current.url}
            title="music player"
            allowFullScreen
          />

        </div>

        {/* PLAYLIST */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            Playlist
          </h2>

          <div className="space-y-3">

            {filteredSongs.map((song,index)=>(
              <div
                key={index}
                onClick={()=>setCurrent(song)}
                className="p-3 bg-gray-100 rounded cursor-pointer hover:bg-gray-200"
              >
                {song.title}
                <span className="text-sm text-gray-500 ml-2">
                  ({song.lang})
                </span>
              </div>
            ))}

          </div>

        </div>

      </div>

    </div>

  )
}