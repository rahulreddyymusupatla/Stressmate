export function getSuggestion(level:string){
  if(level==="High") return "Take rest and talk to someone you trust.";
  if(level==="Medium") return "Try short breaks and breathing exercises.";
  return "You are doing well. Keep tracking your mood.";
}
