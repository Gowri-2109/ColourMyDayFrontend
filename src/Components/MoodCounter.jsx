import React from "react";

function Moodcounter({mood,count}){
    return(
        <div className="counter-container">
            <p className="mood">{mood}</p>
            {count === null || count === undefined ?(
                <img src="/no-moods-image.png" className="moodcounter-image" />
            ):(
                <h3 className="count">{count}</h3>
            )}
            
        </div>
    )
}
export default Moodcounter;  