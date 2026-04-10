import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const logoSrc = import.meta.env.BASE_URL + "logo.png";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Approach", href: "#approach" },
    { name: "Programs", href: "#programs" },
    { name: "Community", href: "#community" },
    { name: "Get Involved", href: "#get-involved" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header 
      className={`fixed top-10 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-[#F5EDE4]/90 backdrop-blur-md shadow-sm py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 z-50">
            <img 
              src={logoSrc} 
              alt="Common Ground Living" 
              className="h-10 w-auto object-contain"
              onError={(e) => {
                // Fallback if logo is missing
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="font-serif font-bold text-xl tracking-tight text-[#6F5D58]">
              Common Ground Living
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm font-medium text-[#6F5D58] hover:text-[#B29780] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <Button 
              className="bg-[#B29780] text-white hover:bg-[#8F7368] rounded-full px-6"
              onClick={() => document.getElementById("get-involved")?.scrollIntoView({ behavior: "smooth" })}
            >
              Donate
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 text-[#6F5D58]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`fixed inset-0 bg-[#F5EDE4] z-40 transition-transform duration-300 ease-in-out flex flex-col justify-center items-center ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col items-center gap-8 text-xl">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href}
                className="font-serif font-medium text-[#6F5D58] hover:text-[#B29780] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <Button 
              className="bg-[#B29780] text-white hover:bg-[#8F7368] rounded-full px-8 py-6 text-lg mt-4"
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById("get-involved")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Donate
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
