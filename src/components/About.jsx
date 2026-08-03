import { Cloud, Cpu, TrendingUp } from "lucide-react";

function About() {
  const highlights = [
    {
      icon: <Cloud size={34} />,
      title: "Cloud Support",
      description:
        "Maintaining reliable cloud applications through proactive monitoring, incident management, and production support.",
    },
    {
      icon: <Cpu size={34} />,
      title: "Automation",
      description:
        "Building automation solutions that eliminate repetitive tasks, reduce manual effort, and improve operational efficiency.",
    },
    {
      icon: <TrendingUp size={34} />,
      title: "Continuous Improvement",
      description:
        "Passionate about identifying opportunities to optimize processes, strengthen system reliability, and deliver measurable business impact.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-slate-900 py-24 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          About Me
        </h2>

        <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-9 text-slate-300">
          I specialize in keeping cloud applications reliable, stable, and
          efficient. My passion lies in solving production issues, automating
          repetitive operational tasks, and improving cloud reliability through
          Google Cloud Platform. I enjoy investigating complex technical
          problems, identifying their root causes, and building long-term
          solutions that reduce manual effort while creating measurable business
          impact.
        </p>

        <p className="mx-auto mt-8 max-w-4xl text-center text-lg leading-9 text-slate-300">
          My background in customer support and virtual assistance has also
          strengthened my communication, collaboration, and problem-solving
          skills, allowing me to effectively bridge technical solutions with
          business needs. I believe the best support doesn't simply resolve
          issues—it prevents them through automation, continuous improvement,
          and proactive monitoring.
        </p>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          {highlights.map((item) => (

            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20"
            >

              <div className="mb-6 text-blue-400">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-400">
                {item.description}
              </p>

            </div>

          ))}

        </div>

        <div className="mx-auto mt-20 max-w-4xl rounded-2xl border border-blue-500/20 bg-blue-600/10 px-8 py-8 text-center">

          <p className="text-xl italic leading-9 text-slate-200">
            "I enjoy transforming complex production challenges into reliable,
            automated solutions that create measurable business impact."
          </p>

        </div>

      </div>
    </section>
  );
}

export default About;