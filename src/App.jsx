import React, { useState } from "react";
import {BrowserRouter , Routes, Route} from "react-router-dom";
import Navigation from "./Components/Navigation";
import HomePage from "./Pages/HomePage";
import Insights from "./Pages/Insights";
import MoodPage from "./Components/MoodPage";
import Calendar from "./Pages/Calendar";
// import Moodcounter from "./Components/MoodCounter";

// const NO_MOODS_IMAGE = "/no-moods-image.png"

function App(){
  const [currentPage,setCurrentPage] = useState("home");
  // const [happy,setHappy] = useState(null);
  // const [excited,setExcited] = useState(null);
  // const [sad,setSad] = useState(null);
  // const [angry,setAngry] = useState(null);
  // const [tired,setTired] = useState(null);
  const [moods,setMoods] = useState([]);

  return(
    <div>
   
      <BrowserRouter> 
      <Navigation onPageChange = {setCurrentPage}/>  
      <Routes>
        <Route path="/" element={<HomePage/>} />
{/* 
        <Route path = "/MoodPage" element={<MoodPage
        happy={happy} setHappy={setHappy}
        excited={excited} setExcited={setExcited}
        sad={sad} setSad={setSad}
        angry={angry} setAngry={setAngry}
        tired={tired} setTired={setTired}/>}/> */}
        <Route path="/moodpage" element = {<MoodPage moods ={moods} setMoods={setMoods}/>}
        />

        {/* <Route path ="/insights" element={<Insights
        happy={happy}
        excited={excited}
        sad={sad}
        angry={angry}
        tired={tired}/>}/> */}

        <Route path="/insights" element ={<Insights moods={moods}/>}/>

        <Route path="/calendar" element ={<Calendar moods ={moods}/>}/>
      </Routes>
    </BrowserRouter>  
    </div>
  )
}

export default App;