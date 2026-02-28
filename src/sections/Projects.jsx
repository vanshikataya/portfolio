import { useState } from 'react';
import { myProjects } from '../constants/index.js';

const ProjectCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="group relative rounded-2xl bg-black-200 border border-black-300 p-7
                 hover:border-black-500 transition-all duration-500 hover:shadow-2xl hover:shadow-black-200
                 hover:-translate-y-2 cursor-pointer overflow-hidden">
      {/* Spotlight background */}
      <div className="absolute top-0 right-0">
        <img src={project.spotlight} alt="spotlight" className="w-full h-48 object-cover rounded-xl opacity-50" />
      </div>

      {/* Gradient glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-blue-500/5
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

      <div className="relative z-10">
        {/* Logo */}
        <div className="flex items-center justify-between mb-5">
          <div className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg" style={project.logoStyle}>
            <img className="w-10 h-10 shadow-sm" src={project.logo} alt={project.title} />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-3
                       group-hover:text-white transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${expanded ? 'max-h-[600px]' : 'max-h-24'}`}>
          <p className="text-sm leading-relaxed text-white-600
                        group-hover:text-white-800 transition-colors duration-500 mb-2">
            {project.desc}
          </p>
          {project.subdesc && (
            <p className="text-sm leading-relaxed text-white-600
                          group-hover:text-white-800 transition-colors duration-500 mt-2">
              {project.subdesc}
            </p>
          )}
        </div>

        {/* Read More / Read Less */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
          className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors duration-300 mt-2 mb-4">
          {expanded ? 'Read Less ↑' : 'Read More ↓'}
        </button>

        {/* Divider */}
        <div className="w-full h-px bg-black-300 group-hover:bg-black-500 transition-colors duration-300 mb-4" />

        {/* Tags */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            {project.tags.map((tag, i) => (
              <div key={i} className="tech-logo">
                <img src={tag.path} alt={tag.name} />
              </div>
            ))}
          </div>

          {project.href && (
            <a
              className="flex items-center gap-2 cursor-pointer text-white-600 hover:text-white transition-colors"
              href={project.href}
              target="_blank"
              rel="noreferrer">
              <p className="text-sm">Live Site</p>
              <img src="/assets/arrow-up.png" alt="arrow" className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section className="c-space my-20">
      <p className="head-text">Projects</p>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-7 mt-12 items-start">
        {myProjects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
