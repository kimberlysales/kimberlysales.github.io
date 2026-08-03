import { Briefcase, Activity, Zap, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: <Briefcase size={36} />,
    number: "6+",
    label: "Combined Years of Professional Experience",
  },
  {
    icon: <Activity size={36} />,
    number: "90%",
    label: "Reduced Manual Monitoring",
  },
  {
    icon: <Zap size={36} />,
    number: "50%",
    label: "Faster Incident Response",
  },
  {
    icon: <TrendingUp size={36} />,
    number: "8",
    label: "Tickets / Week Capacity",
  },
];

function Highlights() {
  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-white">
          Professional Highlights
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-center text-slate-400">
          Measurable achievements from cloud support, automation,
          and production engineering.
        </p>

        <div className="grid gap-8 mt-16 md:grid-cols-2 lg:grid-cols-4">

          {highlights.map((item) => (

            <motion.div
              key={item.label}
              whileHover={{
                y: -12,
                scale: 1.05,
              }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 18,
              }}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center transition-all duration-500 hover:border-blue-400 hover:shadow-[0_30px_80px_rgba(59,130,246,0.45)]"
            >

              {/* Background Glow */}

              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

              {/* Icon */}

              <div className="relative flex justify-center">

                <div className="absolute h-16 w-16 rounded-2xl bg-blue-500 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-30"></div>

                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-all duration-500 group-hover:scale-125 group-hover:rotate-6 group-hover:bg-blue-500 group-hover:text-white">

                  {item.icon}

                </div>

              </div>

              {/* Number */}

              <h3 className="relative mt-8 text-5xl font-extrabold text-white transition-all duration-300 group-hover:scale-110 group-hover:text-blue-400">
                {item.number}
              </h3>

              {/* Label */}

              <p className="relative mt-4 leading-7 text-slate-300 transition-colors duration-300 group-hover:text-white">
                {item.label}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Highlights;