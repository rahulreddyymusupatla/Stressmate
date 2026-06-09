import { useState } from "react";

const quotes = [
"I am calm and in control",
"My mind is strong and peaceful",
"I release all stress from my body",
"Every breath brings me peace",
"I deserve happiness and balance",
"I am stronger than my worries",
"Peace begins with me",
"I choose calm over chaos",
"My mind is clear and focused",
"Today I welcome positivity"
];

export default function Affirmations(){

const [quote,setQuote]=useState(quotes[0]);

const newQuote=()=>{
setQuote(quotes[Math.floor(Math.random()*quotes.length)]);
}

return(

<div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-100 to-amber-100 flex flex-col items-center justify-center p-10">

<h1 className="text-4xl font-bold mb-10">
Daily Positive Affirmations
</h1>

<div className="bg-white shadow-xl rounded-2xl p-10 max-w-xl text-center">

<p className="text-2xl italic text-gray-700">
“{quote}”
</p>

<button
onClick={newQuote}
className="mt-8 px-6 py-3 bg-orange-400 text-white rounded-lg hover:bg-orange-500"
>
New Affirmation
</button>

</div>

</div>

)
}