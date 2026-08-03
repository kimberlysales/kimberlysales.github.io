import {
    Briefcase,
    Cloud,
    Activity,
    Bot,
    Laptop,
    Headphones,
  } from "lucide-react";
  
  
  function Achievements() {
  
    const achievements = [
      {
        icon: <Briefcase size={40} />,
        title: "6+ Years Experience",
        description:
          "Experience across IT operations, Cloud Support, Customer Service, and Virtual Assistance roles.",
      },
  
      {
        icon: <Cloud size={40} />,
        title: "Cloud Support & Automation",
        description:
          "Reduced manual production monitoring by approximately 90% through automation scripts and cloud monitoring improvements.",
      },
  
      {
        icon: <Activity size={40} />,
        title: "50% Faster Incident Response",
        description:
          "Implemented automated monitoring, alerting, and notification workflows to improve production incident response.",
      },
  
      {
        icon: <Bot size={40} />,
        title: "Gemini AI Production Assistant",
        description:
          "Built an internal Gemini Gem that improved ticket investigation and increased resolution capacity from 2–3 tickets/week to approximately 8 tickets/week.",
      },
  
      {
        icon: <Laptop size={40} />,
        title: "Virtual Assistant Experience",
        description:
          "2 years supporting business operations through SEO link building, lead research, email outreach, data entry, and administrative tasks.",
      },
  
      {
        icon: <Headphones size={40} />,
        title: "Customer Support Experience",
        description:
          "2+ years handling escalated customer concerns including account issues, refunds, replacements, fraud cases, and complex troubleshooting.",
      },
    ];
  
  
    return (
      <section
        id="achievements"
        className="bg-slate-950 text-white py-24 px-6"
      >
  
        <div className="max-w-7xl mx-auto">
  
  
          <h2 className="text-4xl md:text-5xl font-bold text-center">
            Career Highlights
          </h2>
  
  
          <p className="mt-5 text-center text-slate-400 max-w-2xl mx-auto">
            Key achievements and experiences that showcase my technical,
            operational, and business support capabilities.
          </p>
  
  
  
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
  
  
            {achievements.map((item) => (
  
              <div
                key={item.title}
                className="
                  group
                  bg-slate-900
                  border
                  border-slate-800
                  rounded-2xl
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-3
                  hover:border-blue-500
                  hover:shadow-xl
                  hover:shadow-blue-500/10
                "
              >
  
                <div
                  className="
                    text-blue-400
                    mb-6
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                >
                  {item.icon}
                </div>
  
  
                <h3
                  className="
                    text-2xl
                    font-bold
                    mb-4
                  "
                >
                  {item.title}
                </h3>
  
  
                <p
                  className="
                    text-slate-400
                    leading-7
                  "
                >
                  {item.description}
                </p>
  
  
              </div>
  
            ))}
  
  
          </div>
  
  
        </div>
  
      </section>
    );
  }
  
  
  export default Achievements;