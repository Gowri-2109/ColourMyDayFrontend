import React from "react";
import MoodPage from "./MoodPage";

function History({moods}){
    const moodEmojiMap = {
        Happy :"😊",
        Excited:"🤩",
        Sad:"😢",
        Angry:"😠",
        Tired:"😴",
    }
    return(
        <>
        <div className="history">
            <h2>Mood History</h2>
            {moods.length === 0 ?(
                <div className="no-moods">
                <p className="no-moods">No moods recorded yet.</p>
                <img src="/no-moods-image.png"className="no-moods-image"/>
                </div>
            ):(
                moods.map((item,index)=>(
                <div key ={index} className="history-datas">
                    <div className="emoji">
                        {moodEmojiMap[item.mood]}
                    </div>
                    <div className="mood-text">
                        <h4>{item.mood}</h4>
                    </div>
                    <div className="date-text">
                        <p>{item.date}</p>
                    </div>
                    {/* <p>{item.note}</p> */}
                </div>
                ))

            )}
            </div>
        </>
    )
}
export default History;