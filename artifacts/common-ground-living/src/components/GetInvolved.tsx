import { motion } from "framer-motion";
import { Heart, Handshake, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GetInvolved() {
  const cards = [
    {
      icon: Heart,
      label: "Support",
      title: "Donate",
      description:
        "Contributions help support the development and delivery of programs, services, and initiatives that respond to real and emerging needs. Every contribution—large or small—plays a role in building sustainable, community-focused solutions.",
      cta: "Make a Donation",
      accent: "#B29780",
    },
    {
      icon: Handshake,
      label: "Collaborate",
      title: "Partner With Us",
      description:
        "We welcome opportunities to connect with organizations, professionals, and community partners across a range of sectors. Whether through shared knowledge, resources, or aligned initiatives, collaboration is central to meaningful and lasting impact.",
      cta: "Explore Partnership",
      accent: "#8F7368",
    },
    {
      icon: Users,
      label: "Join Us",
      title: "Work With Us",
      description:
        "As we continue to develop and expand, we are open to connecting with individuals who are interested in contributing their time, skills, or experience. Opportunities may evolve across various roles, including volunteer, professional, and community-based involvement.",
      cta: "Get in Touch",
      accent: "#6F5D58",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.18 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section id="get-involved" className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-48 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm mb-4 block">
            Get Involved
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-6 leading-tight">
            There is a place for you in this work.
          </h2>
          <p className="text-lg text-[#8F7368] leading-relaxed">
            Common Ground Living is built on connection, collaboration, and shared purpose. There are many ways to be part of this work, and involvement can take different forms as our organization continues to grow and evolve.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col bg-[#F5EDE4] rounded-3xl p-8 md:p-10 hover:shadow-lg transition-all duration-300 border border-[#D9C0A9]/30"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                style={{ backgroundColor: card.accent + "22" }}
              >
                <card.icon className="w-7 h-7" style={{ color: card.accent }} />
              </div>
              <span
                className="text-xs font-medium tracking-wider uppercase mb-2"
                style={{ color: card.accent }}
              >
                {card.label}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#6F5D58] mb-4">
                {card.title}
              </h3>
              <p className="text-[#8F7368] leading-relaxed flex-grow mb-8">
                {card.description}
              </p>
              <Button
                className="w-full rounded-full py-5 font-medium text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: card.accent }}
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {card.cta}
              </Button>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[90px]">
          <path d="M0,45 C240,90 480,0 720,45 C960,90 1200,0 1440,45 L1440,90 L0,90 Z" fill="#F5EDE4"/>
        </svg>
      </div>
    </section>
  );
}
