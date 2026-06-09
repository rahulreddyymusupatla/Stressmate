import { useEffect, useState } from "react";

export default function StressGame(){

  const [bubbles,setBubbles]=useState<any[]>([]);
  const [score,setScore]=useState(0);

  useEffect(()=>{

    const interval=setInterval(()=>{

      const id=Math.random();

      const newBubble={
        id,
        x:Math.random()*90,
        y:Math.random()*80
      };

      setBubbles((prev)=>[...prev,newBubble]);

    },1000);

    return ()=>clearInterval(interval);

  },[]);

  const popBubble=(id:number)=>{
    setScore(score+1);
    setBubbles(bubbles.filter((b)=>b.id!==id));
  }

  return(
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-yellow-100 to-blue-50 p-10">

      <h1 className="text-3xl text-center mt-10">
        Bubble Pop Game
      </h1>

      <p className="text-center mt-2">Score: {score}</p>

      {bubbles.map((bubble)=>(
        <div
          key={bubble.id}
          onClick={()=>popBubble(bubble.id)}
          className="absolute w-16 h-16 bg-pink-400 rounded-full cursor-pointer"
          style={{
            left:`${bubble.x}%`,
            top:`${bubble.y}%`
          }}
        />
      ))}

    </div>
  );
}