import profile from "../assets/images/profile.jpg";
import { motion } from "framer-motion";

function Hero() {
  const stats = [
    {
      value: "6+",
      label: "Years Combined Experience",
    },
    {
      value: "90%",
      label: "Manual Monitoring Reduced",
    },
    {
      value: "50%",
      label: "Faster Incident Response",
    },
    {
      value: "8/week",
      label: "Ticket Resolution Capacity",
    },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl"></div>

        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-blue-500/10 blur-3xl"></div>
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 py-20 md:px-6 md:py-24 text-center">

        {/* Profile */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative mb-10"
        >
          <div className="absolute inset-0 rounded-full bg-blue-500 opacity-30 blur-3xl"></div>

          <img
            src={profile}
            alt="Kimberly B. Sales"
            className="relative h-44 w-44 rounded-full border-4 border-blue-500 object-cover shadow-2xl shadow-blue-500/20 sm:h-52 sm:w-52 md:h-64 md:w-64"
          />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-7xl"
        >
          Kimberly B. Sales
        </motion.h1>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-5 text-xl font-bold text-blue-400 sm:text-2xl md:text-3xl"
        >
          System Administrator
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-2 text-base text-slate-300 sm:text-lg"
        >
          Cloud Support • Customer Support
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-8 max-w-3xl px-2 text-base leading-7 text-slate-400 sm:px-0 sm:text-lg sm:leading-8"
        >
          System Administrator specializing in Google Cloud Platform (GCP),
          production operations, automation, and AI-powered solutions.
          Passionate about improving system reliability, reducing manual
          operational effort, and delivering stable cloud environments through
          proactive monitoring and incident management.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10"
        >
          <a
            href="#projects"
            className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold transition hover:bg-blue-700 sm:px-8 sm:py-4 sm:text-base"
          >
            View My Projects →
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-14 grid w-full max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 md:p-6"
            >
              <h3 className="text-3xl font-extrabold text-blue-400 sm:text-4xl">
                {item.value}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-300">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;