function Contact() {
    return (
      <section
        id="contact"
        className="bg-slate-950 text-white py-20 px-6"
      >
        <div className="max-w-6xl mx-auto text-center">
  
          <h2 className="text-4xl font-bold mb-6">
            Let's Connect
          </h2>
  
          <p className="text-slate-400 max-w-2xl mx-auto mb-10">
            I'm open to opportunities in Cloud Support, IT Operations,
            Automation, Virtual Assistance, and Customer Support roles.
            Feel free to reach out for collaborations or career opportunities.
          </p>
  
  
          <div className="flex flex-col md:flex-row justify-center gap-5">
  
            <a
              href="mailto:saleskimberly.b@gmail.com"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
            >
              Email Me
            </a>
  
  
            <a
              href="https://www.linkedin.com/in/kimberly-sales-80aa09267/"
              target="_blank"
              className="border border-slate-700 hover:border-blue-500 px-6 py-3 rounded-lg transition"
            >
              LinkedIn
            </a>
  
  
            <a
              href="https://github.com/kimberlysales"
              target="_blank"
              className="border border-slate-700 hover:border-blue-500 px-6 py-3 rounded-lg transition"
            >
              GitHub
            </a>
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Contact;