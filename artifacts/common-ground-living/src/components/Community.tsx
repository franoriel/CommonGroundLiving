import { motion } from "framer-motion";
import { Building2, Church, Briefcase, HeartHandshake, Stethoscope, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Community() {
  const partners = [
    {
      icon: Building2,
      title: "Government & Legal",
      description: "Probation offices, legal aid organizations, and municipal housing agencies helping us navigate systems and advocate for residents.",
    },
    {
      icon: Church,
      title: "Faith Communities",
      description: "Congregations and spiritual centers offering belonging, mentorship, and vital community connections to those rebuilding their lives.",
    },
    {
      icon: Briefcase,
      title: "Employers",
      description: "Businesses committed to fair hiring practices who believe in the value and reliability of individuals with lived experience.",
    },
    {
      icon: HeartHandshake,
      title: "Social Services",
      description: "Community organizations providing complementary services — food security, legal support, mental health resources, and more.",
    },
    {
      icon: Stethoscope,
      title: "Healthcare Providers",
      description: "Clinics and practitioners who provide culturally competent, trauma-informed healthcare to our residents and the broader community.",
    },
    {
      icon: GraduationCap,
      title: "Education & Training",
      description: "Colleges, training programs, and adult education providers creating accessible pathways to new skills and credentials.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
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
    <section
      id="community"
      className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-48 bg-[#F5EDE4]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='44'%3E%3Crect x='1' y='1' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='45' y='1' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='-21' y='23' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='23' y='23' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='67' y='23' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3C/svg%3E")`,
      }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm mb-4 block">
            Community & Partnerships
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-6 leading-tight">
            Reintegration is a community effort.
          </h2>
          <p className="text-lg text-[#8F7368] leading-relaxed">
            No single organization can do this work alone. Common Ground Living is building a coalition across Simcoe County — connecting housing, employment, healthcare, and community into a web of support that makes lasting change possible.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-7 border border-[#D9C0A9]/40 hover:border-[#B29780]/50 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-[#D9C0A9]/30 flex items-center justify-center mb-5 group-hover:bg-[#D9C0A9]/60 transition-colors">
                <partner.icon className="w-6 h-6 text-[#8F7368]" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#6F5D58] mb-3">
                {partner.title}
              </h3>
              <p className="text-[#8F7368] leading-relaxed text-sm">
                {partner.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#6F5D58] rounded-3xl p-10 md:p-14 text-center max-w-4xl mx-auto"
        >
          <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#F5EDE4] mb-6">
            Join our network.
          </h3>
          <p className="text-[#D9C0A9] text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            We are actively seeking partners across Simcoe County who share our belief in second chances. Whether your organization provides services, space, employment, or expertise — there is a place for you in this work.
          </p>
          <Button
            size="lg"
            className="bg-[#B29780] text-white hover:bg-[#AB8C75] rounded-full px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
            onClick={() => document.getElementById("get-involved")?.scrollIntoView({ behavior: "smooth" })}
          >
            Partner With Us
          </Button>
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
