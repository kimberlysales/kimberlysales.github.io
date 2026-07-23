import profile from "../assets/images/profile.jpg";
import { Download, Mail } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center px-6 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>
            <p className="text-blue-400 font-semibold uppercase tracking-[0.2em] mb-5">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Kimberly
              <span className="block text-blue-500">
                B. Sales
              </span>
            </h1>

            <h2 className="mt-6 text-xl md:text-2xl font-semibold text-slate-300 leading-relaxed">
              System Administrator | Cloud Support Engineer | Virtual Assistant | Customer Support
            </h2>

            <p className="mt-8 text-lg text-slate-400 leading-8 max-w-xl">
              System Administrator with experience supporting cloud-based
              applications on Google Cloud Platform (GCP), specializing in
              production support, incident management, process automation, and
              technical troubleshooting. Backed by customer support and virtual
              assistance experience, I enjoy solving complex technical
              challenges, streamlining workflows, and delivering reliable
              solutions that improve both business operations and customer
              experience.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/resume/Kimberly_Sales_Resume.pdf"
                download
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition duration-300 px-6 py-3 rounded-lg font-semibold shadow-lg"
              >
                <Download size={20} />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-slate-700 hover:border-blue-500 hover:bg-slate-900 transition duration-300 px-6 py-3 rounded-lg font-semibold"
              >
                <Mail size={20} />
                Contact Me
              </a>
            </div>

            {/* Technology Stack */}
            <div className="mt-12">
              <p className="text-slate-500 uppercase text-sm tracking-widest mb-4">
                Technologies
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  "Google Cloud Platform",
                  "Google Kubernetes Engine",
                  "Cloud Monitoring",
                  "Logs Explorer",
                  "BigQuery",
                  "Python",
                  "Gemini",
                  "ServiceNow",
                  "Jira",
                  "PromQL",
                  "MQL",
                  "Automation"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-full text-sm text-slate-300 hover:border-blue-500 transition duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <div className="relative">

              {/* Blue Glow */}
              <div className="absolute inset-0 rounded-full bg-blue-600 blur-3xl opacity-20"></div>

              {/* Profile Image */}
              <img
                src={profile}
                alt="Kimberly B. Sales"
                className="relative w-80 h-80 md:w-96 md:h-96 rounded-full object-cover border-4 border-slate-800 shadow-2xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;