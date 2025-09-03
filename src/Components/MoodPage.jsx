import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function MoodPage({moods,setMoods}){
  const navigate = useNavigate();
    const [note, setNote] = useState("");

  const saveMood = (mood) => {
    const now = new Date();
    const newEntry = {
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString(),
      mood: mood,
      note: note,
    };
    setMoods([...moods, newEntry]);
    setNote(""); // clear note after saving
  };
  return(
    <>
    <button className="back-button" onClick={()=>navigate("/")}>{"\u2B05"} Back</button>
    <div className="mood-page">

    <div className="content">
      <h2>How are you feeling today?</h2>

    <div className="calendar-buttons">
    {/* <button className="Happy" onClick={()=>setHappy(happy+1)}> <h1>😊</h1>Happy</button>
    <button className="Excited" onClick={()=>setExcited(excited+1)}><h1>🤩 </h1>Excited</button>
    <button className="Sad"onClick={()=>setSad(sad+1)}><h1>😢</h1>Sad</button>
    <button className="Angry"onClick={()=>setAngry(angry+1)}><h1>😠</h1>Angry</button>
    <button className="Tired"onClick={()=>setTired(tired+1)}><h1>😴</h1>Tired</button> */}
    <button className="Happy" onClick={()=>setMoods([...moods, { date: new Date().toLocaleDateString(), mood: "Happy" }])}><h1>😊</h1>Happy</button>
<button className="Excited" onClick={()=>setMoods([...moods, { date: new Date().toLocaleDateString(), mood: "Excited" }])}><h1>🤩</h1>Excited</button>
<button className="Sad" onClick={()=>setMoods([...moods, { date: new Date().toLocaleDateString(), mood: "Sad" }])}><h1>😢</h1>Sad</button>
<button className="Angry" onClick={()=>setMoods([...moods, { date: new Date().toLocaleDateString(), mood: "Angry" }])}><h1>😠</h1>Angry</button>
<button className="Tired" onClick={()=>setMoods([...moods, { date: new Date().toLocaleDateString(), mood: "Tired" }])}><h1>😴</h1>Tired</button>

    </div>

    <div className="mood-notes">
    <textarea className="notes-text" type="text" placeholder="Enter about your day"
    value={note}
              // onChange={(e) => setNote(e.target.value)}/>
              />
    </div>

    </div>
    {/* <button className="save-mood">Save Mood</button> */}
    </div>
    </>
  )
}
export default MoodPage;