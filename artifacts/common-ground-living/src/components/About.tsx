import { motion } from "framer-motion";

export function About() {
  const aboutImageSrc = import.meta.env.BASE_URL + "about.png";

  return (
    <section id="about" className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-48 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-[#8F7368]/10 mix-blend-multiply"></div>
              <img 
                src={aboutImageSrc} 
                alt="Compassionate conversation between two individuals" 
                className="w-full h-auto object-cover aspect-[4/3]"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 -bottom-6 -left-6 w-2/3 h-full rounded-2xl border-2 border-[#D9C0A9] hidden md:block"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm mb-4 block">About Us</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-8 leading-tight">
              Rooted in dignity, compassion, and second chances.
            </h2>
            
            <div className="space-y-6 text-[#8F7368] text-lg leading-relaxed">
              <p>
                Based in Simcoe County, Ontario, Common Ground Living is a new organization dedicated to providing transitional housing and wraparound support for individuals leaving the criminal justice system.
              </p>
              <p>
                We are not a government agency or a corporate institution. We are a community-centered organization that believes deeply in the humanity of every person, regardless of their past. We know that true reintegration requires more than just a roof—it requires a foundation of trust.
              </p>
              <p>
                Our mission is to extend a steady hand to those who need it, creating an environment that feels like a home, where individuals can rebuild their lives with dignity and a genuine sense of belonging.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[90px]">
          <path d="M0,45 C240,90 480,0 720,45 C960,90 1200,0 1440,45 L1440,90 L0,90 Z" fill="#F5EDE4"/>
        </svg>
      </div>
    </section>
  );
}
