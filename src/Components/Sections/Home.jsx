

import {RevealOnScreen} from "../RevealOnScreen";
export const Home = ()=>{
    return <section id="home" className="min-h-screen flex items-center justify-center relative">
       
        <div className="text-center z-10 px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 ">
                    Hello, I’m
                    </h1>
            <div className="text-5xl md:text-7xl font-bold mb-6 animate-name-highlight">
                <h1>
                Lokeswaran

                </h1>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto text-lg">
                    Hi, I’m Lokeswaran
                    A Computer Science student passionate about building reliable, scalable, and user-focused software solutions. I enjoy solving real-world problems using modern web technologies and continuously improving my skills through hands-on projects.
                </p>
            </div>
           
            <div className="flex justify-center gap-4">

                <div className="inline-flex justify-center">
                    <a href="#projects" className="bg-blue-500 px-6 py-3 rounded transition 
                    relative hover:-translate-y-0.5 text-white font-medium overflow-hidden hover:shodow-[0_0_15px_rgba(59,130,246,0.4)]">
                    View Projects
                    </a>
                </div>

                <div className="inline-flex justify-center">
                    <a href="#projects" className="transition-all duration-200 py-3 px-6  
                    rounded font-medium border border-blue-500/50 text-blue-500 
                    hover:-translate-y-0.5 overflow-hidden hover:shodow-[0_0_15px_rgba(59,130,246,0.4)]">
                    Contact Me
                    </a>
                </div>

            </div>


        </div>


        
         </section>
}