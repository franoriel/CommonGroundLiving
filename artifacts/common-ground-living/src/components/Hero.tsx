import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  const heroImageSrc = import.meta.env.BASE_URL + "hero.png";

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#D9C0A9]/20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImageSrc} 
          alt="Diverse community gathering" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5EDE4]/95 via-[#F5EDE4]/80 to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#6F5D58] leading-tight mb-6">
              Creating space for safety, growth and belonging
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <p className="text-2xl md:text-3xl font-serif italic text-[#8F7368] mb-10">
              — A path forward.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Button 
              size="lg" 
              className="bg-[#B29780] text-white hover:bg-[#8F7368] rounded-full px-8 py-6 text-lg shadow-md hover:shadow-lg transition-all"
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            >
              Learn More
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-[#AB8C75] text-[#6F5D58] hover:bg-[#D9C0A9]/30 rounded-full px-8 py-6 text-lg transition-all"
              onClick={() => document.getElementById("get-involved")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get Involved
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
