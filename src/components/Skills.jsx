function Skills() {
    const skillGroups = [
      {
        title: "☁ Cloud & Infrastructure",
        skills: [
          "Google Cloud Platform (GCP)",
          "Google Kubernetes Engine (GKE)",
          "Cloud Monitoring",
          "Logs Explorer",
          "BigQuery"
        ]
      },
      {
        title: "⚙ Automation & Development",
        skills: [
          "Python Automation",
          "Apache Airflow",
          "Google Gemini",
          "PromQL",
          "MQL"
        ]
      },
      {
        title: "🔧 IT Operations & Support",
        skills: [
          "ServiceNow",
          "Jira",
          "Incident Management",
          "Root Cause Analysis (RCA)",
          "Technical Troubleshooting"
        ]
      },
      {
        title: "💼 Business & Customer Support",
        skills: [
          "Customer Support",
          "Virtual Assistance",
          "Manual Lead Generation",
          "SEO Link Building",
          "Data Research"
        ]
      }
    ];
  
    return (
      <section
        id="skills"
        className="bg-slate-900 text-white py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
  
          <h2 className="text-4xl font-bold mb-12">
            Technical Skills
          </h2>
  
          <div className="grid md:grid-cols-2 gap-8">
  
            {skillGroups.map((group, index) => (
              <div
                key={index}
                className="bg-slate-950 border border-slate-800 rounded-xl p-6 hover:border-blue-500 transition"
              >
  
                <h3 className="text-xl font-bold mb-5">
                  {group.title}
                </h3>
  
                <div className="flex flex-wrap gap-3">
  
                  {group.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-slate-800 px-4 py-2 rounded-full text-sm text-slate-300"
                    >
                      {skill}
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
  
  export default Skills;