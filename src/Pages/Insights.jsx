import React from "react";
import MoodCounter from "../Components/MoodCounter";
import MoodbarChart from "../Components/MoodbarChart";

// function Insights({happy,excited,sad,angry,tired}){

//   const moods =[
//     {name:"Happy",count:happy},
//     {name:"Excited",count:excited},
//     {name:"Sad",count:sad},
//     {name:"Angry",count:angry},
//     {name:"Tired",count:tired},
//   ]
function Insights({ moods }) {
  const moodTypes = ["Happy", "Excited", "Sad", "Angry", "Tired"];
  const moodCount = moodTypes.map((moodName) => {
    return{
      name:moodName,
    count: moods.filter((m) => m.mood === moodName).length,
    };
  });
  // render as before, using moodCounts

  return(
    <>
    <h2 className="bar-chart-title">Mood Frequency</h2>
    <MoodbarChart moodData={moodCount.filter(({count}) => count > 0)} />
      
    <h2 className="mood-counters-title">Mood Counters</h2>
    <div className="displayCounter">
      {moodCount.map(({name,count})=>
      count >0 ? <MoodCounter key ={name} mood ={name} count={count}/>:null
      )}
      
    </div>
    
    </>
  )
}
export default Insights;