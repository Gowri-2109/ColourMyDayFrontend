import React from "react";
import Navigation from '../Components/Navigation';
import {Calendar, Plus} from 'lucide-react'
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import MoodPage from "../Components/MoodPage";

function HomePage (){
    const navigate = useNavigate();
    return(
        <>
        {/* <Navigation /> */}
        <div className="container">
            <div className="firstrow">
                <h1 className="title">My Mood Journal</h1>
                {/* <button className="addbutton">Add Mood</button> */}
            </div>
            <div className="center-image">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOE237cEs--yy9yFIf4g1HQMAIZY5mZAg_o_90a1gs2LrV1yLysdkayZwL4zhnq5iK8Ic&usqp=CAU" className="center" />
            </div>
            <p className="text">Welcome back!</p>
            <div className="buttons">
                <button  className="twobutton" onClick={()=>navigate("/moodpage")}>Add Mood</button>
                <button  className="twobutton"onClick={()=>navigate("/insights")}>View Insights</button>
            </div>
        </div>
        </>
    )
}
export default HomePage;