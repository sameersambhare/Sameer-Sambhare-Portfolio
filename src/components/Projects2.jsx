import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import projectBanner from '../assets/projectBanner.png';

const Projects2 = () => {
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
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const bgPositionsArray = {
    "Vista Hi Reff Designs": "0 0",
    "Occhi Designs": "0 35%",
    "Oneplus Clone": "0 64%",
    "WebverseCo": "0 96%",
  };

  const scalePreview = (e) => {
    if (!canHover || !previewRef.current) return;

    const mouseInside = isMouseInsideContainer(e);
    if (mouseInside !== isInside) {
      setIsInside(mouseInside);
      gsap.to(previewRef.current, { scale: mouseInside ? 1 : 0, duration: 0.3 });
    }
  };

  const movePreview = (e) => {
    if (!canHover || !previewRef.current) return;

    const previewRect = previewRef.current.getBoundingClientRect();
    previewRef.current.style.left = `${e.pageX - previewRect.width / 2}px`;
    previewRef.current.style.top = `${e.pageY - previewRect.height / 2}px`;
  };

  const movePreviewImg = (projectId) => {
    if (!canHover || !previewImgRef.current) return;

    gsap.to(previewImgRef.current, { backgroundPosition: bgPositionsArray[projectId] || "0 0", duration: 0.4 });
  };

  const isMouseInsideContainer = (e) => {
    if (!projectsRef.current) return false;

    const containerRect = projectsRef.current.getBoundingClientRect();
    return (
      e.pageX >= containerRect.left &&
      e.pageX <= containerRect.right &&
      e.pageY >= containerRect.top &&
      e.pageY <= containerRect.bottom
    );
  };

  useEffect(() => {
    if (!projectsRef.current || !canHover) return undefined;

    const handleMouseMove = (e) => {
      scalePreview(e);
      movePreview(e);
    };

    document.addEventListener("mousemove", handleMouseMove);

    const projectsChildren = Array.from(projectsRef.current.children);
    const listeners = projectsChildren.map((project) => {
      const listener = () => movePreviewImg(project.textContent.trim());
      project.addEventListener("mousemove", listener);
      return { project, listener };
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      listeners.forEach(({ project, listener }) => {
        project.removeEventListener("mousemove", listener);
      });
    };
  }, [canHover, isInside]);

  return (
    <div className="mainPage relative w-full min-h-[100svh] overflow-hidden bg-zinc-950 px-4 py-10 text-[#9D9EA7] sm:px-6">
      <div ref={previewRef} className="preview pointer-events-none absolute z-[3] hidden h-[15vw] w-[30vw] origin-center overflow-hidden scale-0 md:block">
        <div ref={previewImgRef} className="preview-img h-full w-full pointer-events-none" style={{ backgroundImage: `url(${projectBanner})`, backgroundPosition: "0 0", backgroundSize: "cover" }}></div>
      </div>
      <div ref={projectsRef} className="projects flex min-h-[calc(100svh-5rem)] w-full flex-col justify-center gap-3 sm:gap-4">
        {projectList.map((item, index) => (
          <div className="project cursor-pointer bg-[#1D1D1F] px-4 py-5 text-[#9D9EA7] transition-colors duration-300 hover:text-white sm:px-6 sm:py-6" key={index}>
            <a href={item.link} target='_blank' rel="noreferrer">
              <h1 className='text-[11vw] leading-none transition-transform duration-500 hover:translate-x-6 sm:text-[8vw] lg:text-[6vw] lg:hover:translate-x-[4vw]'>{item.id}</h1>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects2;
