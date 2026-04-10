import { motion } from "framer-motion";

export function Programs() {
  const programsImageSrc = import.meta.env.BASE_URL + "programs.png";

  const programs = [
    { name: "Transitional Housing" },
    { name: "Life Skills & Employment" },
    { name: "Mental Health & Wellness" },
    { name: "Community Reintegration" },
    { name: "Peer Support Networks" },
  ];

  return (
    <section id="programs" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm">Programs</span>
              <span className="bg-[#D9C0A9]/30 text-[#8F7368] text-xs px-3 py-1 rounded-full font-medium">
                In Development
              </span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-8 leading-tight">
              Building a flexible, forward-looking framework.
            </h2>
            
            <p className="text-[#8F7368] text-lg leading-relaxed mb-10">
              As we prepare for our launch, we are developing a comprehensive suite of programs designed to address the multifaceted challenges of reintegration. Our aspirational framework is focused on practical outcomes and sustained wellbeing.
            </p>

            <ul className="space-y-6">
              {programs.map((program, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-6 h-6 rounded-full bg-[#B29780] flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-xl font-serif text-[#6F5D58] font-medium">
                    {program.name}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-t-full overflow-hidden shadow-2xl border-8 border-[#F5EDE4]">
              <img 
                src={programsImageSrc} 
                alt="Individual focused on building skills for the future" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#D9C0A9] rounded-full -z-10 mix-blend-multiply opacity-50"></div>
            <div className="absolute top-1/4 -right-6 w-32 h-32 bg-[#C0A392] rounded-full -z-10 mix-blend-multiply opacity-30"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
