import { useState, useEffect } from "react";

export default function FocusTimer(){

const [time,setTime]=useState(180);
const [running,setRunning]=useState(false);

useEffect(()=>{

let timer:any;

if(running && time>0){

timer=setInterval(()=>{
setTime((prev)=>prev-1);
},1000);

}

return ()=>clearInterval(timer);

},[running,time]);

const start=()=>{
setRunning(true);
}

const reset=()=>{
setRunning(false);
setTime(180);
}

const minutes=Math.floor(time/60);
const seconds=time%60;

return(

<div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-300 to-blue-50 flex flex-col items-center justify-center">

<h1 className="text-4xl font-bold mb-8">
3 Minute Mind Reset
</h1>

<div className="text-6xl font-bold mb-10">
{minutes}:{seconds.toString().padStart(2,"0")}
</div>

<div className="flex gap-4">

<button
onClick={start}
className="px-6 py-3 bg-blue-500 text-white rounded-lg"
>
Start
</button>

<button
onClick={reset}
className="px-6 py-3 bg-gray-300 rounded-lg"
>
Reset
</button>

</div>

<p className="mt-8 text-gray-600">
Close your eyes and breathe slowly
</p>

</div>

)
}