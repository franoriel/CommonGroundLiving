export function Footer() {
  const logoSrc = import.meta.env.BASE_URL + "logo.png";

  const links = [
    { name: "About Us", href: "#about" },
    { name: "Our Approach", href: "#approach" },
    { name: "Programs", href: "#programs" },
    { name: "Community", href: "#community" },
    { name: "Get Involved", href: "#get-involved" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#6F5D58] text-[#D9C0A9] py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={logoSrc}
                alt="Common Ground Living"
                className="h-16 w-auto object-contain"
                style={{ mixBlendMode: "screen" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <p className="text-[#C0A392] font-serif italic text-lg mb-2">
              Creating space for safety, growth and belonging.
            </p>
            <p className="text-[#AB8C75] text-sm">A path forward.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[#F5EDE4] font-serif text-lg font-bold mb-5">Navigate</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#C0A392] hover:text-[#F5EDE4] transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F5EDE4] font-serif text-lg font-bold mb-5">Contact</h4>
            <div className="space-y-3 text-sm text-[#C0A392]">
              <p>Simcoe County, Ontario, Canada</p>
              <a
                href="mailto:info@commongroundliving.ca"
                className="block hover:text-[#F5EDE4] transition-colors"
              >
                info@commongroundliving.ca
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#8F7368]/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#AB8C75]">
          <p>&copy; {new Date().getFullYear()} Common Ground Living. All rights reserved.</p>

          <div className="flex items-center gap-3">
            <span className="text-[#AB8C75]">In collaboration with</span>
            <a
              href="https://immigration.simcoe.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="opacity-80 hover:opacity-100 transition-opacity"
              aria-label="Simcoe County"
            >
              <img
                src="https://immigration.simcoe.ca/wp-content/themes/aoda-child-theme/img/logos/Simcoewhite.png"
                alt="Simcoe County"
                className="h-7 w-auto object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
