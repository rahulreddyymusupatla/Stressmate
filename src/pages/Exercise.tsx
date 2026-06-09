export default function Exercise() {

  const videos = [

    {
      title: "Yoga For Complete Beginners",
      url: "https://www.youtube.com/embed/v7AYKMP6rOE"
    },

    {
      title: "10 Minute Full Body Stretch",
      url: "https://www.youtube.com/embed/g_tea8ZNk5A"
    },

    {
      title: "5 Minute Deep Breathing Exercise",
      url: "https://www.youtube.com/embed/odADwWzHR24"
    },

    {
      title: "10 Minute Stress Relief Yoga",
      url: "https://www.youtube.com/embed/oBu-pQG6sTY"
    }

  ];

  return (

    <div className="min-h-screen bg-green-50 p-10">

      <h1 className="text-3xl font-bold mb-10 text-center">
        Quick Stress Relief Exercises
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

        {videos.map((video, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow">

            <h2 className="font-semibold mb-3 text-lg">
              {video.title}
            </h2>

            <iframe
              width="100%"
              height="260"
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