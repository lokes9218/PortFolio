

export const About=()=>{
    const frontendSkills=["React","Vue","TypeScript","TailwindCSS","Svelte"];
    const backendSkills=["Node.js","Python","Aws","MongoDB","Firebase"];
    return <section id="About"  className="flex items-center justify-center min-h-screen py-20">
        <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl text-center font-bold mb-8 bg-gradient-to-r from-blue-900 via-blue-700 via-blue-600 via-blue-500 to-cyan-400  bg-clip-text text-transparent">
            About Me
            </h2>
            <div className="rounded-xl p-8 border border-white/10  transition-all">
                <p className="text-gray-300 mb-6">
                    Passionate developer with expertise in building scalable web
                    applications and creating innovative solutions.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4">Frontend</h3>
                        <div className="flex flex-wrap gap-2">
                            {frontendSkills.map((tech,key) => (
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
                    </div>
                    <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4">backend</h3>
                        <div className="flex flex-wrap gap-2">
                            {backendSkills.map((tech,key) => (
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
                    </div>
                </div>

                {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">fsdagfwe</div> */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                    
                    <div className="p-6 rounded-xl border border-white/10 
                                    transition-all duration-300 
                                    hover:-translate-y-1 
                                    hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                        <h3 className="text-xl font-bold mb-4">🎓 Education</h3>
                        <ul  className="list-disc list-inside text-gray-300 space-y-2"> 
                            <li>
                                <strong>
                                    B.Tech Computer science engineering 
                                </strong> VIT Chennai (2025-2026)
                            </li>
                            <li>
                                I am a Computer Science student passionate about building practical and impactful applications.
                                I enjoy working with
                                 modern web technologies and solving real-world problems through code.
                            </li>
                        </ul>
                    </div>

                    <div className="p-6 rounded-xl border border-white/10 
                                    transition-all duration-300 
                                    hover:-translate-y-1 
                                    hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                        <h3 className="text-xl font-bold mb-4">💼 Work Experience</h3>
                        <div className="space-y-4 text-gray-300">
                            <li>
                                <strong>
                                    Research CNI Summer Intern
                                </strong> VIT Chennai May 2025 - July 2025
                            </li>
                            <li>
                                <strong>
                                    Research CCPS Summer Intern
                                </strong> VIT Chennai May 2025 - July 2025
                            </li>
                            <li>
                                <strong>
                                    Research SRIP Summer Intern
                                </strong> VIT Chennai May 2025 - July 2025
                            </li>
                            
                                
                                                        
                        </div>
                    </div>

                </div>


            </div>

        </div>

    </section>
}