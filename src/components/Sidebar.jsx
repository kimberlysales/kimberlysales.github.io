import profile from "../assets/images/profile.jpg";
import {
  MapPin,
  Mail,
  Github,
  Linkedin,
  Download,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-0 h-screen bg-slate-950 border-r border-slate-800">

      <div className="h-full flex flex-col justify-between p-8">

        {/* Top */}
        <div>

          {/* Profile */}
          <div className="flex flex-col items-center">

            <img
              src={profile}
              alt="Kimberly Sales"
              className="w-36 h-36 rounded-full object-cover border-4 border-slate-800 shadow-xl"
            />

            {/* KS Logo */}
            <div className="mt-6 w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
              KS
            </div>

            <h1 className="mt-5 text-2xl font-bold text-center">
              Kimberly Sales
            </h1>

            <p className="text-slate-400 text-center mt-2">
              Cloud Support Engineer
            </p>

          </div>

          {/* Badge */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">

            {[
              "Google Cloud",
              "Automation",
              "Production Support",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300"
              >
                {item}
              </span>
            ))}

          </div>

          {/* Contact */}
          <div className="mt-10 space-y-4">

            <a
              href="#"
              className="flex items-center gap-3 rounded-xl bg-slate-900 border border-slate-800 p-4 hover:border-blue-500 transition"
            >
              <MapPin size={18} className="text-blue-400" />
              <span>Cavite, Philippines</span>
            </a>

            <a
              href="saleskimberly.b@gmail.com"
              className="flex items-center gap-3 rounded-xl bg-slate-900 border border-slate-800 p-4 hover:border-blue-500 transition"
            >
              <Mail size={18} className="text-blue-400" />
              <span>Email</span>
            </a>

            <a
              href="https://github.com/kimberlysales"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl bg-slate-900 border border-slate-800 p-4 hover:border-blue-500 transition"
            >
              <Github size={18} className="text-blue-400" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/kimberly-sales-80aa09267/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl bg-slate-900 border border-slate-800 p-4 hover:border-blue-500 transition"
            >
              <Linkedin size={18} className="text-blue-400" />
              <span>LinkedIn</span>
            </a>

          </div>

        </div>

        {/* Bottom */}
        <div>

          <a
            href="/resume/Kimberly_Sales_Resume.pdf"
            download
            className="flex items-center justify-center gap-3 rounded-xl bg-blue-600 py-4 font-semibold hover:bg-blue-700 transition"
          >
            <Download size={18} />
            Download Resume
          </a>

          <div className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-center">

            <p className="text-green-400 font-semibold">
              🟢 Available for Opportunities
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;