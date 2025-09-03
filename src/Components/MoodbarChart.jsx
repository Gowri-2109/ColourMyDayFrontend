import React from "react";
import { BarChart,Bar,XAxis,YAxis,CartesianGrid,Tooltip,Legend, ResponsiveContainer, Cell } from "recharts";

function MoodbarChart({moodData}){
    return(
        <div className="barchart">
            {moodData.length === 0 ?(
                <img src="/no-moods-image.png" className="moodfrequency-image"/>
            ):(
        <div className="bar-chart">
            <ResponsiveContainer width="70%" height="100%">
        <BarChart data ={moodData}>
            <CartesianGrid strokeDasharray = "3 3"/>
            <XAxis dataKey = "name"/>
            <YAxis allowDecimals ={false}/>
            <Tooltip />
            <Legend />
             <Bar dataKey = "count">
             {moodData.map((entry,index)=>(
                <Cell key ={`cell-${index}`}
                fill={
                    entry.name === "Happy" ? "rgba(62, 224, 189, 0.623)":
                    entry.name === "Excited" ? "rgba(236, 236, 146, 0.803)":
                    entry.name === "Sad" ? "rgba(95, 120, 243, 0.742)":
                    entry.name === "Angry" ? "rgb(245, 116, 116)":
                    entry.name === "Tired" ? "rgba(161, 160, 160, 0.889)":
                    "#8884d8"
                }
                />
             ))}
            </Bar>
        </BarChart>
        </ResponsiveContainer>
        </div>
            )}
        </div>
    )
}
export default MoodbarChart;