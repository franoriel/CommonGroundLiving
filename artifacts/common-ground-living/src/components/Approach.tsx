import { motion } from "framer-motion";
import { Heart, Shield, Users, Home, UserCheck, CheckSquare } from "lucide-react";

export function Approach() {
  const pillars = [
    {
      title: "Trauma-Informed Care",
      description: "We recognize the widespread impact of trauma and integrate this understanding into every aspect of our environment and services.",
      icon: Heart,
    },
    {
      title: "Strength-Based",
      description: "We focus on individuals' inherent strengths and capabilities, empowering them to take the lead in their own recovery and growth.",
      icon: Shield,
    },
    {
      title: "Community Integration",
      description: "We build bridges between our residents and the broader Simcoe County community, fostering connections that combat isolation.",
      icon: Users,
    },
    {
      title: "Safe Housing",
      description: "We provide physical spaces that prioritize safety, comfort, and peace—environments that feel like home, not institutions.",
      icon: Home,
    },
    {
      title: "Individualized Plans",
      description: "We understand there is no single path forward. Support is tailored to each person's unique background, needs, and goals.",
      icon: UserCheck,
    },
    {
      title: "Case Management",
      description: "We offer dedicated, compassionate guidance to navigate complex systems, from healthcare to employment.",
      icon: CheckSquare,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="approach" className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-48 bg-[#F5EDE4]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm mb-4 block">Our Approach</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-6">
            A steady hand extended.
          </h2>
          <p className="text-lg text-[#8F7368]">
            Reintegration is a journey that requires compassion, structure, and evidence-based support. Our model is built on pillars that prioritize the whole person.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {pillars.map((pillar, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-[#D9C0A9]/30"
            >
              <div className="w-14 h-14 rounded-full bg-[#D9C0A9]/30 flex items-center justify-center mb-6">
                <pillar.icon className="w-7 h-7 text-[#8F7368]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#6F5D58] mb-4">
                {pillar.title}
              </h3>
              <p className="text-[#8F7368] leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[90px]">
          <path d="M0,45 C240,0 480,90 720,45 C960,0 1200,90 1440,45 L1440,90 L0,90 Z" fill="#ffffff"/>
        </svg>
      </div>
    </section>
  );
}
