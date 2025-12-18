// import "./App.css"
// import { LoadingScreen } from "./Components/LoadingScreen";
// import {Navbar} from "./Components/Navbar"
// import "./index.css"
// import React,{useState} from 'react';

// function App(){
//   const [isloaded,setisloaded]=useState(false);
//   return (
//     <>
//       {!isloaded && (<LoadingScreen onComplete={() => setisloaded(true)} />}{""}
//         <div className={`min-h-screen transition-opacity duration-700 ${isloaded ? "opacity-100" : "opacity-0"} bg-black text-gray-100`}>
//           <Navbar />
//         </div>
//       )
//     </>
//   );
// }
// export default App;

import "./App.css";
import { LoadingScreen } from "./Components/LoadingScreen";
import { Navbar } from "./Components/Navbar";
import "./index.css";
import React, { useState } from "react";
import {Mobilemenubar} from "./Components/Mobilemenubar";
import {Home} from "./Components/Sections/Home";
import {About} from "./Components/Sections/About";
import {Project} from "./Components/Sections/Project";
import {RevealOnScreen} from "./Components/RevealOnScreen";

function App() {
  const [isloaded, setisloaded] = useState(false);
  const [openmenu, setopenmenu] = useState(false);

  return (
    <>
      {!isloaded && (
        <LoadingScreen onComplete={() => setisloaded(true)} />
      )}

      {isloaded && (
        <div className="min-h-screen transition-opacity duration-700 opacity-100 bg-black text-gray-100">
          <Navbar openmenu={openmenu} setopenmenu={setopenmenu}/>
          <Mobilemenubar openmenu={openmenu} setopenmenu={setopenmenu}/>
          <Home />
          <About />
          <Project />
          <RevealOnScreen/>
        </div>
      )}
    </>
  );
}

export default App;




