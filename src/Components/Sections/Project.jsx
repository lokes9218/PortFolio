

// export const Project =()=>{
//     return <section id="Project" className="min-h-screen justify-center items-center py-20"> 
//         <div className="max-w-5xl mx-auto px-4">
//             <div className="text-3xl font-bold mb-8">
//                 Featured Projects
//             </div>
//         </div>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
//             <h3>Frontend Developer</h3>
//             <p>Backend learning Phase </p>

//             <div>
//                 {["react","Node.js","MongoDb","Express"].map((tech,key)=>(
//                     <span
//                                 key={tech}
//                                 className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm
//                                 hover:bg-blue-500/20
//                                 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
//                                 transition"
//                                 >
//                                 {tech}
//                                 </span>
//                 ))}
//             </div>
//         </div>
        

//     </section>
// }

export const Project = () => {
  return (
    <section id="Project" className="min-h-screen py-20 flex items-center">
      <div className="max-w-5xl mx-auto px-4 w-full">
        
        <h2 className="text-3xl text-center font-bold mb-8 bg-gradient-to  from-blue-900 via-blue-500 to-cyan-400  bg-clip-text text-transparent">
          Featured Projects
        </h2>
                  
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* <div className="p-6 rounded-xl border border-white/10"> */}
          <div className="p-6 rounded-xl border border-white/10 
                                    transition-all duration-300 
                                    hover:-translate-y-1 
                                    hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            <h3 className="text-xl font-semibold mb-2">
              Frontend Developer
            </h3>
            <p className="text-gray-400 mb-4">
              Backend learning phase
            </p>

            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "MongoDB", "Express"].map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm
                  hover:bg-blue-500/20
                  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                  transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex justify-between items-center ">
              <a href="#" className=" text-blue-400 hover:text-blue-300 transition-colors"> 
                View Projects →
              </a>
            </div>

          </div>
          <div className="p-6 rounded-xl border border-white/10 
                                    transition-all duration-300 
                                    hover:-translate-y-1 
                                    hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            <h3 className="text-xl font-semibold mb-2">
              Frontend Developer
            </h3>
            <p className="text-gray-400 mb-4">
              Backend learning phase
            </p>

            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "MongoDB", "Express"].map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm
                  hover:bg-blue-500/20
                  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                  transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex justify-between items-center ">
              <a href="#" className=" text-blue-400 hover:text-blue-300 transition-colors"> 
                View Projects →
              </a>
            </div>

          </div>
          <div className="p-6 rounded-xl border border-white/10 
                                    transition-all duration-300 
                                    hover:-translate-y-1 
                                    hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            <h3 className="text-xl font-semibold mb-2">
              Frontend Developer
            </h3>
            <p className="text-gray-400 mb-4">
              Backend learning phase
            </p>

            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "MongoDB", "Express"].map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm
                  hover:bg-blue-500/20
                  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                  transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex justify-between items-center ">
              <a href="#" className=" text-blue-400 hover:text-blue-300 transition-colors"> 
                View Projects →
              </a>
            </div>

          </div>
          <div className="p-6 rounded-xl border border-white/10 
                                    transition-all duration-300 
                                    hover:-translate-y-1 
                                    hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            <h3 className="text-xl font-semibold mb-2">
              Frontend Developer
            </h3>
            <p className="text-gray-400 mb-4">
              Backend learning phase
            </p>

            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "MongoDB", "Express"].map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm
                  hover:bg-blue-500/20
                  hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)]
                  transition"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex justify-between items-center ">
              <a href="#" className=" text-blue-400 hover:text-blue-300 transition-colors"> 
                View Projects →
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
