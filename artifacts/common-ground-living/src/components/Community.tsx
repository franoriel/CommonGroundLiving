import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Community() {
  return (
    <section
      id="community"
      className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-48 bg-[#F5EDE4]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='44'%3E%3Crect x='1' y='1' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='45' y='1' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='-21' y='23' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='23' y='23' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3Crect x='67' y='23' width='42' height='20' rx='1.5' fill='none' stroke='%238F7368' stroke-width='0.7' stroke-opacity='0.09'/%3E%3C/svg%3E")`,
      }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm mb-4 block">
            Join Our Network
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-6 leading-tight">
            Collaborate. Contribute. Create impact.
          </h2>

          <div className="space-y-5 text-[#8F7368] text-lg leading-relaxed mb-10">
            <p>
              Common Ground Living is building a network of partners, collaborators, and supporters who are aligned with our commitment to dignity, opportunity, and community care.
            </p>
            <p>
              We welcome connection with organizations, professionals, and community members across a range of sectors. Whether you offer services, resources, space, knowledge, or simply share a vision for stronger, more responsive supports—there are many ways to be part of this work.
            </p>
            <p>
              As our programs and initiatives continue to take shape, we are focused on building meaningful relationships that can evolve over time and respond to emerging needs.
            </p>
          </div>

          <Button
            size="lg"
            className="bg-[#B29780] text-white hover:bg-[#8F7368] rounded-full px-10 py-6 text-lg shadow-md hover:shadow-lg transition-all"
            onClick={() => document.getElementById("get-involved")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get In Touch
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
