import SpotlightCard from "./SpotlightCard";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/portfolio";
import {
  Bot,
  Cloud,
  Bell,
  Search,
  ArrowUpRight,
  X,
} from "lucide-react";

const icons = {
  1: <Bot size={42} />,
  2: <Cloud size={42} />,
  3: <Bell size={42} />,
  4: <Search size={42} />,
};

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section
        id="projects"
        className="bg-slate-900 text-white py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl md:text-5xl font-bold text-center">
            Featured Projects
          </h2>

          <p className="mt-5 mb-16 mx-auto max-w-3xl text-center text-slate-400">
            Real-world cloud engineering, automation, and production support
            projects that delivered measurable business impact.
          </p>

          <div className="grid gap-8 md:grid-cols-2">

            {projects.map((project) => (

              <SpotlightCard
                key={project.id}
                whileHover={{
                  y: -12,
                  scale: 1.04,
                }}
                transition={{
                  type: "spring",
                  stiffness: 280,
                  damping: 18,
                }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-950 p-8 transition-all duration-500 ease-out hover:-translate-y-3 hover:border-blue-400 hover:shadow-[0_30px_80px_rgba(59,130,246,0.45)]"
              >

                {/* Icon */}

                <div className="relative">

                  <div className="absolute inset-0 rounded-2xl bg-blue-500 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-30"></div>

                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-all duration-500 group-hover:scale-125 group-hover:rotate-6 group-hover:bg-blue-500 group-hover:text-white">
                    {icons[project.id]}
                  </div>

                </div>

                {/* Title */}

                <h3 className="mt-6 text-2xl font-bold transition-colors duration-300 group-hover:text-blue-400">
                  {project.title}
                </h3>

                <p className="mt-2 text-blue-400">
                  {project.subtitle}
                </p>

                {/* Business Impact */}

                <div className="mt-5 rounded-xl border border-blue-500/20 bg-blue-500/10 p-4 transition-all duration-500 group-hover:border-blue-400 group-hover:bg-blue-500/20">

                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                    Business Impact
                  </p>

                  <p className="mt-2 text-sm font-semibold leading-6 text-white">
                    {project.impact}
                  </p>

                </div>

                {/* Challenge */}

                <p className="mt-5 line-clamp-3 text-slate-400">
                  {project.challenge}
                </p>

                {/* Technologies */}

                <div className="mt-6 flex flex-wrap gap-2">

                  {project.technologies.slice(0, 4).map((tech) => (

                    <span
                      key={tech}
                      className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300 transition-all duration-300 hover:scale-110 hover:border-blue-400 hover:bg-blue-500/20 hover:text-white"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                {/* Footer */}

                <div className="mt-8 flex justify-end">

                  <div className="flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 transition-all duration-300 group-hover:bg-blue-500 group-hover:border-blue-400">

                    <span className="text-sm font-semibold text-blue-300 transition group-hover:text-white">
                      View Case Study
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                    />

                </div>

              </div>

              </SpotlightCard>

            ))}

          </div>

        </div>
      </section>

      <AnimatePresence>

        {selectedProject && (

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >

            <motion.div
              initial={{
                scale: 0.95,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.95,
                opacity: 0,
              }}
              transition={{
                duration: 0.25,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[95vh] overflow-hidden rounded-2xl md:rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl"
            >

              {/* Sticky Header */}

              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-900 px-8 py-6">

                <div className="flex items-center gap-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                    {icons[selectedProject.id]}
                  </div>

                  <div>

                    <h2 className="text-3xl font-bold text-white">
                      {selectedProject.title}
                    </h2>

                    <p className="text-blue-400">
                      {selectedProject.subtitle}
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-red-500"
                >
                  <X size={20} />
                </button>

              </div>

              {/* Scrollable Content */}

              <div className="max-h-[calc(90vh-88px)] overflow-y-auto p-8">

                <div className="mb-10">

                  <h3 className="mb-3 text-xl font-semibold text-white">
                    Challenge
                  </h3>

                  <p className="leading-8 text-slate-300">
                    {selectedProject.challenge}
                  </p>

                </div>

                {/* Solution */}

                <div className="mb-10">

                  <h3 className="mb-3 text-xl font-semibold text-white">
                    Solution
                  </h3>

                  <p className="leading-8 text-slate-300">
                    {selectedProject.solution}
                  </p>

                </div>

                {/* Business Impact */}

                <div className="mb-10 rounded-2xl border border-blue-500/20 bg-blue-600/10 p-6 transition-all duration-500 hover:border-blue-400 hover:bg-blue-500/15">

                  <h3 className="text-lg font-bold text-blue-400">
                    📈 Business Impact
                  </h3>

                  <p className="mt-3 text-lg font-medium leading-8 text-white">
                    {selectedProject.impact}
                  </p>

                </div>

                {/* Technologies */}

                <div className="mb-10">

                  <h3 className="mb-4 text-xl font-semibold text-white">
                    Technologies Used
                  </h3>

                  <div className="flex flex-wrap gap-3">

                    {selectedProject.technologies.map((tech) => (

                      <span
                        key={tech}
                        className="rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm text-white transition-all duration-300 hover:scale-110 hover:border-blue-400 hover:bg-blue-500/20"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                </div>

                {/* Skills Demonstrated */}

                {selectedProject.skills && (

                  <div>

                    <h3 className="mb-4 text-xl font-semibold text-white">
                      Skills Demonstrated
                    </h3>

                    <div className="flex flex-wrap gap-3">

                      {selectedProject.skills.map((skill) => (

                        <span
                          key={skill}
                          className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300 transition-all duration-300 hover:scale-110 hover:border-blue-400 hover:bg-blue-500 hover:text-white"
                        >
                          {skill}
                        </span>

                      ))}

                    </div>

                  </div>

                )}

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </>
  );
}

export default Projects;