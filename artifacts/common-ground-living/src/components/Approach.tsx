import { motion } from "framer-motion";
import { Heart, Shield, Users, Home, UserCheck, CheckSquare } from "lucide-react";

export function Approach() {
  const pillars = [
    {
      title: "Trauma-Informed Care",
      description: "All programs are grounded in trauma-informed principles, ensuring that services are delivered in a manner that prioritizes safety, dignity, and trust. We recognize the impact of lived experiences and embed this understanding into every level of care.",
      icon: Heart,
    },
    {
      title: "Strength-Based Practice",
      description: "We work alongside individuals as partners in their journey, building on their strengths, resilience, and goals. Our approach promotes autonomy, self-efficacy, and long-term personal development.",
      icon: Shield,
    },
    {
      title: "Community Integration",
      description: "We foster meaningful connections between individuals and the broader community, building pathways that reduce isolation and support long-term belonging and stability.",
      icon: Users,
    },
    {
      title: "Safe, Supportive Housing",
      description: "We create environments that prioritize safety, comfort, and dignity—spaces that feel like home, not institutions.",
      icon: Home,
    },
    {
      title: "Individualized Support Plans",
      description: "We recognize that no two journeys are the same. Each individual receives tailored support based on their unique circumstances, needs, and goals. Plans are adaptable and evolve over time, ensuring responsiveness to changing situations and long-term progress.",
      icon: UserCheck,
    },
    {
      title: "Case Management & System Navigation",
      description: "We provide coordinated, ongoing support to help individuals navigate complex systems, including housing, healthcare, employment, and social services. Our model emphasizes continuity of care and strong partnerships across sectors.",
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
            A steady hand, thoughtfully extended.
          </h2>
          <p className="text-lg text-[#8F7368]">
            Reintegration is a complex and deeply personal journey—one that requires compassion, structure, and evidence-informed support. Our approach is rooted in holistic care, recognizing that lasting change happens when individuals are supported as whole people, not just through services, but through meaningful connection and opportunity.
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
