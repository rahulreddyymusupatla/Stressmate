import { useNavigate } from "react-router-dom";
import {
Wind,
Music,
Gamepad2,
Dumbbell,
Leaf,
Sparkles,
Smile,
Timer,
ArrowLeft
} from "lucide-react";

export default function RelaxHub(){

const navigate = useNavigate();

const activities = [

{
title: "Guided Breathing",
desc: "Slow breathing to calm your nervous system.",
icon: <Wind size={28}/>,
path: "/breathing-exercise",
bg: "bg-purple-100"
},

{
title: "Relaxing Music",
desc: "Listen to calming music.",
icon: <Music size={28}/>,
path: "/music",
bg: "bg-pink-100"
},

{
title: "Mini Stress Game",
desc: "Pop bubbles to release stress.",
icon: <Gamepad2 size={28}/>,
path: "/game",
bg: "bg-blue-100"
},

{
title: "Quick Exercises",
desc: "Stretch and relax your body.",
icon: <Dumbbell size={28}/>,
path: "/exercise",
bg: "bg-green-100"
},

{
title: "Nature Sounds",
desc: "Relax with rain & forest sounds.",
icon: <Leaf size={28}/>,
path: "/nature",
bg: "bg-teal-100"
},

{
title: "1-Min Meditation",
desc: "Short calming meditation.",
icon: <Sparkles size={28}/>,
path: "/meditation",
bg: "bg-yellow-100"
},

{
title: "Positive Thoughts",
desc: "Daily affirmations.",
icon: <Smile size={28}/>,
path: "/affirmations",
bg: "bg-purple-200"
},

{
title: "Focus Timer",
desc: "Pomodoro timer for focus.",
icon: <Timer size={28}/>,
path: "/focus",
bg: "bg-orange-100"
}

];

return(

<div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-8">
{/* Back Button */}

<button
onClick={() => navigate("/menu")}
className="absolute top-6 left-6 flex items-center gap-2 text-gray-700 hover:text-black"
>
<ArrowLeft size={20}/>
Back
</button>

{/* Title */}

<h1 className="text-4xl font-bold text-center text-purple-700">
Stress Relief Hub
</h1>

<p className="text-center text-gray-600 mt-2 mb-10">
Take a moment to relax your mind and body.
</p>

{/* Activity Grid */}

<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

{activities.map((item,index)=>(

<div
key={index}
onClick={() => navigate(item.path)}
className={`${item.bg} p-6 rounded-xl shadow-md cursor-pointer hover:scale-105 transition`}
>

<div className="flex items-center gap-3 text-purple-700 mb-2">

{item.icon}

<h2 className="text-xl font-semibold">
{item.title}
</h2>

</div>

<p className="text-gray-700">
{item.desc}
</p>

</div>

))}

</div>

</div>

);

}