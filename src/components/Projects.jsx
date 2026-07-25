function Projects() {
    const projects = [
      {
        title: "Gemini AI Production Triage Assistant",
        description:
          "Designed and developed an internal Gemini Gem that analyzed production tickets, identified similar historical incidents, recommended the correct support team, and surfaced previous resolutions. This significantly reduced investigation time and increased ticket resolution capacity.",
        technologies: [
          "Gemini",
          "Google Cloud",
          "Automation",
          "Jira"
        ]
      },
      {
        title: "Production Monitoring Automation",
        description:
          "Developed automation scripts that reduced manual production monitoring by approximately 90%, allowing engineers to focus on higher-value operational tasks while maintaining production reliability.",
        technologies: [
          "Python",
          "Google Cloud",
          "Cloud Monitoring",
          "Logs Explorer"
        ]
      },
      {
        title: "Cloud Monitoring & Alerting",
        description:
          "Implemented automated monitoring and alerting using Google Cloud Monitoring, Logs Explorer, PromQL, and MQL, improving incident response time by approximately 50%.",
        technologies: [
          "PromQL",
          "MQL",
          "Cloud Monitoring",
          "GCP"
        ]
      }
    ];
  
    return (
      <section
        id="projects"
        className="bg-slate-900 text-white py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">
  
          <h2 className="text-4xl font-bold text-center mb-4">
            Featured Projects
          </h2>
  
          <p className="text-slate-400 text-center max-w-2xl mx-auto mb-16">
            Some of the solutions and automation projects I've built to improve
            production support, cloud operations, and incident management.
          </p>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-slate-950 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>
  
                <p className="text-slate-400 leading-7">
                  {project.description}
                </p>
  
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
  
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Projects;