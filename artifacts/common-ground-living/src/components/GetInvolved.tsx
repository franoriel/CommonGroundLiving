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
        "Your generosity directly funds housing, wraparound services, and the people who make this work possible. Every contribution — large or small — helps someone take their next step forward.",
      cta: "Make a Donation",
      href: "#contact",
      accent: "#B29780",
    },
    {
      icon: Handshake,
      label: "Collaborate",
      title: "Partner With Us",
      description:
        "If your organization provides services, employment, space, or expertise that supports reintegration, we want to connect. We believe this work is stronger when it is shared.",
      cta: "Explore Partnership",
      href: "#contact",
      accent: "#8F7368",
    },
    {
      icon: Users,
      label: "Join Us",
      title: "Work With Us",
      description:
        "We are building a team and volunteer base who believe in the mission. If you have skills, time, or a calling to support this work, we would love to hear from you.",
      cta: "Get in Touch",
      href: "#contact",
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
            Whether you give your time, your resources, or your organization's expertise, your involvement makes a tangible difference in someone's path forward.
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
