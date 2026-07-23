function Projects() {
    const projects = [
      {
        title: "AI-Powered Production Triage Assistant",
        role: "Cloud Support Engineer | System Administrator",
        description:
          "Developed an internal Gemini Gem solution to improve production incident triage by analyzing historical issues, identifying similar cases, recommending resolutions, and routing incidents to the appropriate support teams.",
        technologies: [
          "Google Gemini",
          "GCP",
          "Incident Management",
          "Automation"
        ],
        impact: [
          "Increased ticket resolution capacity from 2–3 tickets weekly to 8+ tickets weekly",
          "Reduced investigation time by providing previous solutions and recommended ownership routing",
          "Improved consistency in production incident handling"
        ]
      },
      {
        title: "GCP Production Monitoring Automation",
        role: "Cloud Operations Automation",
        description:
          "Built automation workflows to streamline production monitoring by integrating cloud monitoring tools, logs analysis, and notification channels to proactively detect critical issues.",
        technologies: [
          "Google Cloud Platform",
          "Cloud Monitoring",
          "Logs Explorer",
          "PromQL",
          "MQL",
          "Apache Airflow"
        ],
        impact: [
          "Reduced manual monitoring activities by approximately 90%",
          "Improved incident response time by approximately 50%",
          "Enabled faster detection of production issues through automated alerts"
        ]
      },
      {
        title: "Cloud Production Incident Investigation & RCA",
        role: "Application / Cloud Support",
        description:
          "Investigated production issues by analyzing application behavior, cloud logs, infrastructure metrics, and operational data to identify root causes and implement permanent solutions.",
        technologies: [
          "Google Kubernetes Engine (GKE)",
          "BigQuery",
          "Error Reporting",
          "Logs Explorer",
          "ServiceNow",
          "Jira"
        ],
        impact: [
          "Resolved production incidents within SLA timelines",
          "Implemented root cause analysis instead of temporary fixes",
          "Improved system reliability through preventive actions"
        ]
      }
    ];
  
    return (
      <section
        id="projects"
        className="bg-slate-950 text-white py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
  
          <h2 className="text-4xl font-bold mb-12">
            Featured Projects
          </h2>
  
          <div className="grid md:grid-cols-3 gap-8">
  
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-blue-500 transition"
              >
  
                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>
  
                <p className="text-blue-400 mt-2 font-semibold">
                  {project.role}
                </p>
  
                <p className="text-slate-400 mt-4 text-sm leading-relaxed">
                  {project.description}
                </p>
  
  
                <h4 className="mt-5 font-semibold">
                  Technologies
                </h4>
  
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-slate-800 px-3 py-1 rounded-full text-sm text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
  
  
                <h4 className="mt-5 font-semibold">
                  Impact
                </h4>
  
                <ul className="mt-3 text-sm text-slate-400 space-y-2 list-disc list-inside">
                  {project.impact.map((item, i) => (
                    <li key={i}>
                      {item}
                    </li>
                  ))}
                </ul>
  
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Projects;