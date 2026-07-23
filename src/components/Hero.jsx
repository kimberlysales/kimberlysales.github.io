function Hero() {
    return (
        <section
        id="home"
        className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-6">
        <div className="max-w-4xl text-center">
          <p className="text-blue-400 font-semibold tracking-widest uppercase mb-4">
            Welcome to my portfolio
          </p>
  
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Kimberly Sales
            <span className="block text-blue-500">Buencivillo</span>
          </h1>
  
          <h2 className="mt-6 text-xl md:text-2xl text-slate-300 font-medium">
            Cloud Support Engineer • System Administrator • Customer Support • Virtual Assistant
          </h2>
  
          <p className="mt-8 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            I build automation that improves operations, solve complex production
            issues, and deliver exceptional customer experiences through cloud
            technologies, process optimization, and technical support.
          </p>
  
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700 transition">
              Download Resume
            </button>
  
            <button className="rounded-lg border border-slate-600 px-6 py-3 font-semibold hover:bg-slate-800 transition">
              View Projects
            </button>
          </div>
        </div>
      </section>
    );
  }
  
  export default Hero;