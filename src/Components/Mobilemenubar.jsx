// import { useEffect } from "react"

// export const Mobilemenubar=({openmenu,setopenmenu})=>{
    
//     return (
//         <div className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out>
//             ${openmenu ? "h-screen opacity-100 poiter-events-auto ":"h-0 opacity-0 poiter-events-none " }
//         `}
//             <button onClick={()=>setopenmenu(false)} className="absolute top-6 right-6 text-white text-3xl focus:outline-none">
//                 &times;
//             </button>
//         </div>
//     );
// }


import { useEffect } from "react";

export const Mobilemenubar = ({ openmenu, setopenmenu }) => {
  return (
    <div
      className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out
      ${openmenu ? "h-screen opacity-100 pointer-events-auto" : "h-0 opacity-0 pointer-events-none"}`}
    >
      <button
        onClick={() => setopenmenu(false)}
        className="absolute top-6 right-6 text-white text-3xl focus:outline-none"
        aria-label="Close-Menu "
      >
        &times;
      </button>
      <a href="#Home" onClick={()=>setopenmenu(false)} 
      className={`text-2xl text-white font-semibold my-4 transform transition-transform duration-300
                ${openmenu ? "opacity-100 translate-y-0 " :
                              "opacity-0 translate-y-5"
                }`}
      // "text-gray-300 hover:text-white transition-colors"
      > Home</a>
      <a href="#Contact" onClick={()=>setopenmenu(false)} 
      // className="text-gray-300 hover:text-white transition-colors"
      className={`text-2xl text-white font-semibold my-4 transform transition-transform duration-300
                ${openmenu ? "opacity-100 translate-y-0 " :
                              "opacity-0 translate-y-5"
                }`}
      > Contact</a>
      <a href="#About" onClick={()=>setopenmenu(false)}  
      // className="text-gray-300 hover:text-white transition-colors"
      className={`text-2xl text-white font-semibold my-4 transform transition-transform duration-300
                ${openmenu ? "opacity-100 translate-y-0 " :
                              "opacity-0 translate-y-5"
                }`}
      > About</a>
      <a href="#Project" onClick={()=>setopenmenu(false)}  
      // className="text-gray-300 hover:text-white transition-colors"
      className={`text-2xl text-white font-semibold my-4 transform transition-transform duration-300
                ${openmenu ? "opacity-100 translate-y-0 " :
                              "opacity-0 translate-y-5"
                }`}
      > Project</a>
                
    </div>
  );
};
