import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import projectBanner from '../assets/projectBanner.png';

const Projects2 = () => {
  const [url, setUrl] = useState()
  const projectList = [
    { id: "Vista Hi Reff Designs", link: "https://reef-dcoy79oyz-sameersambhares-projects.vercel.app/" },
    { id: "Occhi Designs", link: "https://ochi-fvnst8eod-sameersambhares-projects.vercel.app/" },
    { id: "Oneplus Clone", link: "https://oneplusindia.netlify.app/" },
    { id: "WebverseCo", link: "https://webverseco.netlify.app/" },
  ];

  const projectsRef = useRef(null);
  const previewRef = useRef(null);
  const previewImgRef = useRef(null);
  const [isInside, setIsInside] = useState(false);

  const bgPositionsArray = {
    "Vista Hi Reff Designs": "0 0",
    "Occhi Designs": "0 35%",
    "Oneplus Clone": "0 64%",
    "WebverseCo": "0 96%",
  };

  const scalePreview = (e) => {
    const mouseInside = isMouseInsideContainer(e);
    if (mouseInside !== isInside) {
      setIsInside(mouseInside);
      gsap.to(previewRef.current, { scale: mouseInside ? 1 : 0, duration: 0.3 });
    }
  };

  const movePreview = (e) => {
    const previewRect = previewRef.current.getBoundingClientRect();
    previewRef.current.style.left = `${e.pageX - previewRect.width / 2}px`;
    previewRef.current.style.top = `${e.pageY - previewRect.height / 2}px`;
  };

  const movePreviewImg = (projectId) => {
    gsap.to(previewImgRef.current, { backgroundPosition: bgPositionsArray[projectId] || "0 0", duration: 0.4 });
  };

  const isMouseInsideContainer = (e) => {
    const containerRect = projectsRef.current.getBoundingClientRect();
    return (
      e.pageX >= containerRect.left &&
      e.pageX <= containerRect.right &&
      e.pageY >= containerRect.top &&
      e.pageY <= containerRect.bottom
    );
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      scalePreview(e);
      movePreview(e);
    };

    document.addEventListener("mousemove", handleMouseMove);

    const projectsChildren = Array.from(projectsRef.current.children);
    projectsChildren.forEach((project) => {
      project.addEventListener("mousemove", (e) => movePreviewImg(project.textContent.trim()));
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      projectsChildren.forEach((project) => {
        project.removeEventListener("mousemove", (e) => movePreviewImg(project.textContent.trim()));
      });
    };
  }, [isInside]);

  return (
    <div className="mainPage w-full h-screen bg-zinc-950 text-[#9D9EA7] relative overflow-hidden">
      <div ref={previewRef} className="preview absolute w-[30vw] h-[15vw] overflow-hidden pointer-events-none origin-center scale-0 z-[3]">
        <div ref={previewImgRef} className="preview-img w-full h-full pointer-events-none" style={{ backgroundImage: `url(${projectBanner})`, backgroundPosition: "0 0", backgroundSize: "cover" }}></div>
      </div>
      <div ref={projectsRef} className="projects w-full h-screen flex flex-col justify-center gap-[0.2vw]">
        {projectList.map((item, index) => (
          <div className="project bg-[#1D1D1F] hover:text-white text-[#9D9EA7] cursor-pointer" key={index} onClick={() => { setUrl(item.link) }}>
            <a href={url} target='main'><h1 className='text-[6vw] hover:translate-x-[4vw] duration-500'>{item.id}</h1></a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects2;