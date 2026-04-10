import { motion } from "framer-motion";
import { Home, ShieldCheck, DoorOpen, Heart } from "lucide-react";

export function Programs() {
  const programs = [
    {
      icon: ShieldCheck,
      title: "Bail House",
      description:
        "Structured housing and supervision for individuals released on bail. Providing a stable, accountable environment that supports compliance with bail conditions while individuals await their court proceedings.",
    },
    {
      icon: Home,
      title: "Justice-Involved Supportive Housing",
      description:
        "Longer-term housing with comprehensive wraparound supports for individuals reintegrating into the community following involvement in the justice system. A place to rebuild, with people who believe in you.",
    },
    {
      icon: DoorOpen,
      title: "Justice-Release Shelter",
      description:
        "Immediate, safe housing for individuals leaving custody without stable housing to return to. Bridging the critical gap between release and stable reintegration with dignity and without barriers.",
    },
    {
      icon: Heart,
      title: "Low-Barrier Emergency Shelter",
      description:
        "Designed for individuals with complex needs who may not be able to access traditional shelter services. A low-barrier space where everyone is welcomed, met where they are, and supported forward.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut" },
    },
  };

  return (
    <section id="programs" className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-48 bg-white">
      <div className="container mx-auto px-4 md:px-6">

        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm">Programs</span>
            <span className="bg-[#D9C0A9]/30 text-[#8F7368] text-xs px-3 py-1 rounded-full font-medium border border-[#D9C0A9]/60">
              In Development
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-6 leading-tight">
            A flexible framework built for real needs.
          </h2>
          <p className="text-lg text-[#8F7368] leading-relaxed">
            Common Ground Living is developing a continuum of housing and support programs that respond to the full range of circumstances individuals face when navigating the justice system. Each program is designed to meet people where they are.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-7 max-w-5xl mx-auto"
        >
          {programs.map((program, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-[#F5EDE4] rounded-3xl p-8 md:p-10 border border-[#D9C0A9]/40 hover:border-[#B29780]/50 hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              {/* Subtle decorative circle */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#D9C0A9]/20 group-hover:bg-[#D9C0A9]/35 transition-colors duration-300" />

              <div className="relative">
                <div className="w-13 h-13 w-12 h-12 rounded-2xl bg-[#6F5D58]/8 bg-white border border-[#D9C0A9]/60 flex items-center justify-center mb-6 shadow-sm">
                  <program.icon className="w-6 h-6 text-[#B29780]" strokeWidth={1.5} />
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#6F5D58] mb-4 leading-snug">
                  {program.title}
                </h3>

                <p className="text-[#8F7368] leading-relaxed">
                  {program.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center text-[#AB8C75] text-sm mt-12 max-w-xl mx-auto"
        >
          All programs are currently in development. We are actively engaging with community partners, funders, and government bodies to bring these services to life.
        </motion.p>

      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[90px]">
          <path d="M0,45 C240,90 480,0 720,45 C960,90 1200,0 1440,45 L1440,90 L0,90 Z" fill="#F5EDE4"/>
        </svg>
      </div>
    </section>
  );
}
