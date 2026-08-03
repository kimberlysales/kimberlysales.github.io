import { Mail, Download } from "lucide-react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-3xl md:text-5xl font-bold"> 
          Let's Work Together!
        </h2>

        <p className="mt-6 text-slate-400 leading-8 max-w-2xl mx-auto">
          Open to opportunities where I can contribute my experience in
          System Administration, Cloud Support, Production Operations,
          and Virtual Assistance.
        </p>


        {/* Contact Links */}
        <div className="mt-12 flex flex-col items-center gap-6">

          <a
            href="mailto:saleskimberly.b@gmail.com"
            className="flex items-center justify-center gap-3 text-lg hover:text-blue-400 transition"
          >
            <Mail size={24} />
            Email Me
          </a>


          <a
            href="https://www.linkedin.com/in/kimberly-sales-80aa09267/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-3 text-lg hover:text-blue-400 transition"
          >
            💼 LinkedIn
          </a>

        </div>


        {/* Resume Button */}
        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="mt-12"
        >

          <a
            href={`${import.meta.env.BASE_URL}resume/resume.pdf`}
            download="Kimberly_Sales_Resume.pdf"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl font-semibold text-lg"
          >
            <Download size={22} />
            Download Resume
          </a>

        </motion.div>


      </div>
    </section>
  );
}

export default Contact;