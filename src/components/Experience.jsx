function Experience() {
    const experiences = [
      {
        company: "Accenture",
        role: "System Administrator | App/Cloud Support",
        period: "2025",
        description:
          "Supported cloud-based production environments using Google Cloud Platform (GCP), ensuring system availability, reliability, and operational performance.",
        responsibilities: [
          "Resolved production incidents through ServiceNow and Jira while meeting SLA timelines and performing root cause analysis.",
          "Automated monitoring processes using GCP tools, reducing manual monitoring efforts by 90%.",
          "Created monitoring queries and alerts using Cloud Monitoring, PromQL, and MQL.",
          "Built a Gemini Gem solution that improved ticket triage and increased weekly ticket resolution capacity from 2–3 to 8 tickets.",
          "Conducted knowledge transfer sessions and trained team members across different teams."
        ]
      },
      {
        company: "Amazon",
        role: "Customer Support Associate | Escalation Support",
        period: "2023 - 2025",
        description:
          "Handled complex customer concerns and escalations while providing support through phone, email, and chat channels.",
        responsibilities: [
          "Resolved account issues, refunds, returns, replacements, and payment-related concerns.",
          "Managed escalated cases requiring advanced troubleshooting and decision-making.",
          "Improved customer experience through effective communication and problem resolution.",
          "Collaborated with teams to resolve complex customer issues efficiently."
        ]
      },
      {
        company: "Virtual Assistant",
        role: "SEO Link Building & Manual Lead Generation",
        period: "2020 - 2023",
        description:
          "Supported SEO campaigns through research, outreach, and data management activities.",
        responsibilities: [
          "Performed manual lead generation using Google search operators and Google Dorks.",
          "Conducted prospect research and validated business contact information.",
          "Managed email outreach campaigns and monitored backlink opportunities.",
          "Used SEO tools to support link-building strategies and reporting."
        ]
      }
    ];
  
    return (
      <section
        id="experience"
        className="bg-slate-900 text-white py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
  
          <h2 className="text-4xl font-bold mb-12">
            Professional Experience
          </h2>
  
          <div className="space-y-10">
  
            {experiences.map((experience, index) => (
              <div
                key={index}
                className="border-l-2 border-blue-500 pl-6"
              >
  
                <h3 className="text-2xl font-bold">
                  {experience.company}
                </h3>
  
                <p className="text-blue-400 font-semibold">
                  {experience.role}
                </p>
  
                <p className="text-slate-400 mt-1">
                  {experience.period}
                </p>
  
                <p className="text-slate-300 mt-4">
                  {experience.description}
                </p>
  
                <ul className="mt-4 space-y-2 text-slate-400 list-disc list-inside">
                  {experience.responsibilities.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
  
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Experience;