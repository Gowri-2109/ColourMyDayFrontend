import React  from "react";
import {Star, Home, Calendar, BarChart3} from "lucide-react";
// import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";


    function Navigation({onPageChange}){
        // const navigate = useNavigate();
        
    return(
        <nav className="navi">
            <div className="outer">
                <div className="star">
                    <Star className="star1"/>
                    <h1>Mood Tracker</h1>
                </div>
                <div className="inner">
                    {/* <button onClick={()=>navigate("/")}>
                        <Home />Home
                    </button>
                    <button onClick={()=>navigate("/calendar")}>
                        <Calendar />Calendar
                    </button>
                    <button onClick={()=>navigate("/insights")}>
                        <BarChart3 />Insights
                    </button> */}
                    <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? "nav-btn active" : "nav-btn"
            }
          >
            <Home /> Home
          </NavLink>

          <NavLink 
            to="/calendar" 
            className={({ isActive }) => 
              isActive ? "nav-btn active" : "nav-btn"
            }
          >
            <Calendar /> Calendar
          </NavLink>

          <NavLink 
            to="/insights" 
            className={({ isActive }) => 
              isActive ? "nav-btn active" : "nav-btn"
            }
          >
            <BarChart3 /> Insights
          </NavLink>
                </div>
            </div>
        </nav>
    )

}
export default Navigation;