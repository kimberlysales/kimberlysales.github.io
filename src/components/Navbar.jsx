import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-6">

        {/* Logo */}

        <a
          href="#home"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500 bg-slate-900 text-sm font-bold tracking-wide text-blue-400 transition-all duration-300 hover:scale-105 hover:border-blue-400 hover:bg-blue-600 hover:text-white"
        >
          KS
        </a>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-slate-300 transition duration-300 hover:text-blue-400
              after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0
              after:bg-blue-400 after:transition-all after:duration-300
              hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Button */}

        <button
          className="text-slate-300 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <div className="border-t border-slate-800 bg-slate-950">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-slate-800 px-6 py-4 text-slate-300 transition hover:bg-slate-900 hover:text-blue-400"
            >
              {link.name}
            </a>
          ))}

        </div>
      </div>

    </nav>
  );
}

export default Navbar;