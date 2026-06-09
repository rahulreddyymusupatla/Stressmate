export default function NatureSounds() {

  const videos = [

    {
      title: "Krishna Flute Meditation",
      url: "https://www.youtube.com/embed/2OEL4P1Rz04"
    },

    {
      title: "Divine Krishna Flute Meditation",
      url: "https://www.youtube.com/embed/5qap5aO4i9A"
    },

    {
      title: "Relaxing Bamboo Flute Music",
      url: "https://www.youtube.com/embed/7NOSDKb0HlU"
    },

    {
      title: "Peaceful Indian Flute Meditation",
      url: "https://www.youtube.com/embed/5DiMoehAeOU"
    },

    {
      title: "Temple Meditation Flute",
      url: "https://www.youtube.com/embed/6p_yaNFSYao"
    },

    {
      title: "Deep Meditation Flute Music",
      url: "https://www.youtube.com/embed/1ZYbU82GVz4"
    },

    {
      title: "Himalayan Meditation Relaxation",
      url: "https://www.youtube.com/embed/4WTt69YO2VI"
    },

    {
      title: "Calming River Nature Sounds",
      url: "https://www.youtube.com/embed/lFcSrYw-ARY"
    },

    {
      title: "Rain and Flute Relaxation",
      url: "https://www.youtube.com/embed/odADwWzHR24"
    },

    {
      title: "Morning Birds Nature Sounds",
      url: "https://www.youtube.com/embed/eKFTSSKCzWA"
    }

  ];

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-100 to-blue-50 p-10">

      <h1 className="text-4xl font-bold text-center mb-12">
        Nature Sounds & Flute Meditation
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

        {videos.map((video, index) => (

          <div key={index} className="bg-white rounded-xl shadow-lg p-4">

            <h2 className="font-semibold mb-3 text-lg">
              {video.title}
            </h2>

            <iframe
              width="100%"
              height="250"
              src={video.url}
              title={video.title}
              allowFullScreen
              className="rounded-lg"
            />

          </div>

        ))}

      </div>

    </div>

  );

}