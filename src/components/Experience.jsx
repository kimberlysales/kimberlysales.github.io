import {
    Cloud,
    Headphones,
    Laptop,
  } from "lucide-react";
  
  
  function Experience() {
  
    const experiences = [
      {
        icon: <Cloud size={35} />,
        company: "Accenture",
        role: "System Administrator | Cloud Support Engineer",
        period: "2025 - 2026",
  
        technologies: [
          "Google Cloud Platform",
          "ServiceNow",
          "Jira",
          "Automation",
          "BigQuery",
          "Cloud Monitoring",
        ],
  
        description:
          "Managed production support for cloud-based applications, ensuring system availability, reliability, and operational performance.",
  
        achievements: [
            "Supported production applications running on Google Cloud Platform (GCP), ensuring system availability and reliability through monitoring, troubleshooting, and incident management.",

            "Reduced manual production monitoring by approximately 90% through automation scripts, leaving only scheduled validation checks.",
          
            "Improved incident response time by approximately 50% through automated monitoring, alerting workflows, and notification channels.",
          
            "Built an internal Gemini AI Production Triage Assistant that increased ticket resolution capacity from 2–3 tickets/week to approximately 8 tickets/week while reducing investigation time.",
          
            "Performed root cause analysis on application failures, memory issues, and delayed data processing by analyzing logs, metrics, and application behavior.",
          
            "Created monitoring dashboards, alerts, and queries using Cloud Monitoring, PromQL, and MQL while supporting production investigations with BigQuery.",
        ],
      },
  
  
      {
        icon: <Headphones size={35} />,
        company: "Amazon",
        role: "Customer Support Supervisor",
        period: "2+ Years Experience",
  
        technologies: [
          "Customer Escalations",
          "Account Management",
          "Fraud Investigation",
          "Refunds & Returns",
        ],
  
        description:
          "Handled complex customer concerns and escalations while ensuring excellent customer experience and operational compliance.",
  
        achievements: [
          "Managed escalated cases involving account issues, refunds, replacements, fraud concerns, and third-party seller issues.",
          "Provided coaching and support to improve customer service performance.",
          "Received recognition for delivering high-quality customer support.",
        ],
      },
  
  
      {
        icon: <Laptop size={35} />,
        company: "Virtual Assistant",
        role: "SEO Link Building Specialist",
        period: "2 Years Experience",
  
        technologies: [
          "SEO",
          "Ahrefs",
          "Lead Research",
          "Email Outreach",
          "Data Entry",
        ],
  
        description:
          "Supported digital marketing operations through lead generation, backlink research, email campaigns, and administrative tasks.",
  
        achievements: [
          "Performed manual lead research and prospect identification for link-building campaigns.",
          "Managed email outreach campaigns and validated contact information.",
          "Monitored backlinks and maintained campaign reports.",
        ],
      },
    ];
  
  
    return (
      <section
        id="experience"
        className="bg-slate-900 text-white py-24 px-6"
      >
  
        <div className="max-w-6xl mx-auto">
  
  
          <h2 className="text-3xl md:text-4xl font-bold">
            Professional Experience
          </h2>
  
  
          <p className="text-center text-slate-400 mt-5 max-w-2xl mx-auto">
            A combination of cloud operations, customer support,
            and business process experience.
          </p>
  
  
  
          <div className="relative mt-16">
  
  
            {/* Timeline line */}
            <div className="
              absolute
              left-5
              top-0
              bottom-0
              w-px
              bg-slate-700
              md:left-1/2
            "/>
  
  
  
            <div className="space-y-12">
  
  
              {experiences.map((exp, index) => (
  
                <div
                  key={exp.company}
                  className="
                    relative
                    md:flex
                    md:justify-between
                  "
                >
  
  
                  {/* Timeline Icon */}
                  <div
                    className="
                      absolute
                      left-0
                      md:left-1/2
                      -translate-x-1/2
                      flex
                      items-center
                      justify-center
                      w-10
                      h-10
                      rounded-full
                      bg-blue-600
                      text-white
                    "
                  >
                    {exp.icon}
                  </div>
  
  
  
                  <div
                    className="
                      ml-16
                      md:ml-0
                      md:w-[45%]
                      bg-slate-950
                      border
                      border-slate-800
                      rounded-2xl
                      p-8
                      transition
                      duration-300
                      hover:border-blue-500
                      hover:-translate-y-2
                    "
                  >
  
  
                    <h3 className="text-2xl font-bold">
                      {exp.company}
                    </h3>
  
  
                    <p className="text-blue-400 mt-2">
                      {exp.role}
                    </p>
  
  
                    <p className="text-slate-500 mt-1">
                      {exp.period}
                    </p>
  
  
  
                    <p className="text-slate-300 leading-7 mt-5">
                      {exp.description}
                    </p>
  
  
  
                    <div className="flex flex-wrap gap-2 mt-5">
  
                      {exp.technologies.map((tech)=>(
                        <span
                          key={tech}
                          className="
                            px-3
                            py-1
                            rounded-full
                            bg-blue-500/10
                            text-blue-400
                            text-sm
                          "
                        >
                          {tech}
                        </span>
                      ))}
  
                    </div>
  
  
  
                    <h4 className="
                      mt-6
                      font-semibold
                    ">
                      Key Achievements
                    </h4>
  
  
  
                    <ul className="
                      mt-3
                      space-y-3
                      text-slate-400
                    ">
  
                      {exp.achievements.map((item)=>(
                        <li key={item}>
                          ✓ {item}
                        </li>
                      ))}
  
                    </ul>
  
  
                  </div>
  
  
                </div>
  
              ))}
  
  
            </div>
  
  
          </div>
  
  
        </div>
  
  
      </section>
    );
  }
  
  
  export default Experience;