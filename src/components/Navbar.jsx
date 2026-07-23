function Navbar() {
    return (
      <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
  
          {/* Logo */}
          <a 
            href="#home"
            className="text-xl font-bold text-white"
          >
            Kimberly<span className="text-blue-500">.</span>
          </a>
  
          {/* Navigation Links */}
          <div className="hidden md:flex gap-8 text-slate-300">
            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>
  
            <a href="#experience" className="hover:text-blue-400 transition">
              Experience
            </a>
  
            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>
  
            <a href="#skills" className="hover:text-blue-400 transition">
              Skills
            </a>
  
            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </div>
  
        </div>
      </nav>
    );
  }
  
  export default Navbar;