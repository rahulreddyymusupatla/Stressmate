export function analyzeStress(texts:string[], moods:number[]){
  const examWords=["exam","test","deadline","marks"];
  let score=0;
  texts.forEach(t=>{
    examWords.forEach(w=>{
      if(t.toLowerCase().includes(w)) score++;
    });
  });

  let avgMood = moods.reduce((a,b)=>a+b,0)/moods.length || 5;

  if(score>5 || avgMood<3) return "High";
  if(score>2 || avgMood<5) return "Medium";
  return "Low";
}
