import React from 'react'

const Projects = () => {
    return (
        <div className='w-full h-screen bg-zinc-400 overflow-hidden'>
            <div className="w-full h-screen text-[7.5vw] leading-none uppercase tracking-tighter flex flex-col justify-center">
                <div className="project-heading">
                <h1 className='text-[8.5vw] font-normal'>Projects</h1>
                </div>
                <div className="project-item border-b-[0.2vw]">
                    <h1>Vista Hi Reff Designs</h1>
                </div>
                <div className="project-item border-b-[0.2vw]">
                    <h1>Occhi Designs</h1>
                </div>
                <div className="project-item border-b-[0.2vw]">
                    <h1>Registration Form</h1>
                </div>
                <div className="project-item border-b-[0.2vw]">
                    <h1>Proficiency Excellence Analyzser</h1>
                </div>
            </div>
        </div>
    )
}

export default Projects