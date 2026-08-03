import { motion } from "framer-motion";
import {
  Cloud,
  Cpu,
  Wrench,
  Users,
} from "lucide-react";

const skillGroups = [
  {
    title: "Cloud Technologies",
    icon: <Cloud size={34} />,
    skills: [
      "Google Cloud Platform",
      "Cloud Monitoring",
      "Error Reporting",
      "Google Kubernetes Engine",
      "BigQuery",
      "Logs Explorer",
      "Compute Monitoring",
    ],
  },

  {
    title: "Automation & AI",
    icon: <Cpu size={34} />,
    skills: [
      "SQL",
      "Gemini",
      "PromQL",
      "MQL",
      "Process Automation",
    ],
  },

  {
    title: "Production Support",
    icon: <Wrench size={34} />,
    skills: [
      "ServiceNow",
      "Jira",
      "Incident Management",
      "Root Cause Analysis",
      "Technical Troubleshooting",
      "Production Monitoring",
      "SLA Management",
    ],
  },

  {
    title: "Customer Operations",
    icon: <Users size={34} />,
    skills: [
      "Customer Support",
      "Virtual Assistance",
      "Email Management",
      "Lead Generation",
      "SEO Link Building",
      "Data Entry",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl md:text-5xl font-bold text-center">
          Technical Skills
        </h2>

        <p className="text-slate-400 text-center mt-5 max-w-3xl mx-auto">
          Technologies, tools, and expertise gained through cloud support,
          production engineering, automation, customer support, and virtual
          assistance.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-16">

          {skillGroups.map((group) => (

            <motion.div
              key={group.title}
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-8 transition duration-300 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20"
            >

              <div className="flex items-center gap-4 mb-8">

                <div className="text-blue-400">
                  {group.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {group.title}
                </h3>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {group.skills.map((skill) => (

                  <div
                    key={skill}
                    className="rounded-lg bg-slate-800 px-4 py-3 text-slate-300 transition duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:text-white"
                  >
                    {skill}
                  </div>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;