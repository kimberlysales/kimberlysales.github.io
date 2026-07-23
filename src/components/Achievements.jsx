function Achievements() {
    const achievements = [
      {
        number: "90%",
        title: "Reduction in Manual Monitoring",
        description:
          "Developed automation solutions that reduced manual production monitoring efforts while maintaining scheduled validation checks."
      },
      {
        number: "50%",
        title: "Faster Incident Response",
        description:
          "Implemented automated alerting and monitoring improvements using Google Cloud tools to enable faster detection and response."
      },
      {
        number: "8+",
        title: "Tickets Resolved Weekly",
        description:
          "Built an internal Gemini Gem that improved production triage by identifying previous solutions and routing issues to the correct teams."
      },
      {
        number: "6+",
        title: "Years of Experience",
        description:
          "Combined experience across cloud support, customer service, virtual assistance, automation, and technical operations."
      }
    ];
  
    return (
      <section
        id="achievements"
        className="bg-slate-950 text-white py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
  
          <h2 className="text-4xl font-bold mb-12 text-center">
            Key Achievements
          </h2>
  
          <div className="grid md:grid-cols-4 gap-6">
  
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-blue-500 transition"
              >
                <h3 className="text-4xl font-bold text-blue-500">
                  {item.number}
                </h3>
  
                <h4 className="mt-4 text-lg font-semibold">
                  {item.title}
                </h4>
  
                <p className="mt-3 text-slate-400 text-sm leading-relaxed">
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