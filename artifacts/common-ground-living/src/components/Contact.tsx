import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden pt-24 pb-40 md:pt-32 md:pb-48 bg-[#F5EDE4]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#B29780] font-medium tracking-wider uppercase text-sm mb-4 block">
              Contact
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#6F5D58] mb-6 leading-tight">
              We would love to hear from you.
            </h2>
            <p className="text-lg text-[#8F7368] leading-relaxed max-w-2xl mx-auto">
              Whether you are interested in donating, partnering, joining our team, or simply want to learn more — reach out and we will get back to you soon.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-10 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="md:col-span-2 space-y-8"
            >
              <div>
                <div className="w-11 h-11 rounded-full bg-[#D9C0A9]/40 flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5 text-[#8F7368]" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#6F5D58] mb-1">Location</h4>
                <p className="text-[#8F7368]">
                  Simcoe County, Ontario<br />Canada
                </p>
              </div>

              <div>
                <div className="w-11 h-11 rounded-full bg-[#D9C0A9]/40 flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-[#8F7368]" />
                </div>
                <h4 className="font-serif text-lg font-bold text-[#6F5D58] mb-1">Email</h4>
                <a
                  href="mailto:info@commongroundliving.ca"
                  className="text-[#B29780] hover:text-[#6F5D58] transition-colors"
                >
                  info@commongroundliving.ca
                </a>
              </div>

              <div className="pt-4 border-t border-[#D9C0A9]/50">
                <p className="text-[#8F7368] text-sm leading-relaxed italic">
                  "Common Ground Living is launching soon. We are grateful for your interest and look forward to building this community together."
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="md:col-span-3"
            >
              {submitted ? (
                <div className="bg-white rounded-3xl p-10 text-center border border-[#D9C0A9]/40">
                  <div className="w-16 h-16 rounded-full bg-[#D9C0A9]/30 flex items-center justify-center mx-auto mb-6">
                    <Mail className="w-8 h-8 text-[#B29780]" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#6F5D58] mb-3">
                    Thank you for reaching out.
                  </h3>
                  <p className="text-[#8F7368]">
                    We have received your message and will be in touch shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-3xl p-8 md:p-10 space-y-5 border border-[#D9C0A9]/40"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#6F5D58] mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full rounded-xl border border-[#D9C0A9]/60 bg-[#F5EDE4]/50 px-4 py-3 text-[#6F5D58] placeholder-[#AB8C75]/60 focus:outline-none focus:ring-2 focus:ring-[#B29780]/40 focus:border-[#B29780] transition"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#6F5D58] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full rounded-xl border border-[#D9C0A9]/60 bg-[#F5EDE4]/50 px-4 py-3 text-[#6F5D58] placeholder-[#AB8C75]/60 focus:outline-none focus:ring-2 focus:ring-[#B29780]/40 focus:border-[#B29780] transition"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#6F5D58] mb-2">
                      Subject
                    </label>
                    <select
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full rounded-xl border border-[#D9C0A9]/60 bg-[#F5EDE4]/50 px-4 py-3 text-[#6F5D58] focus:outline-none focus:ring-2 focus:ring-[#B29780]/40 focus:border-[#B29780] transition"
                    >
                      <option value="">Select a topic</option>
                      <option value="donate">I would like to donate</option>
                      <option value="partner">I would like to partner</option>
                      <option value="work">Work or volunteer opportunities</option>
                      <option value="general">General inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#6F5D58] mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full rounded-xl border border-[#D9C0A9]/60 bg-[#F5EDE4]/50 px-4 py-3 text-[#6F5D58] placeholder-[#AB8C75]/60 focus:outline-none focus:ring-2 focus:ring-[#B29780]/40 focus:border-[#B29780] transition resize-none"
                      placeholder="Tell us how we can work together..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#B29780] text-white hover:bg-[#8F7368] rounded-full py-6 text-lg font-medium transition-all shadow-md hover:shadow-lg"
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[90px]">
          <path d="M0,45 C240,0 480,90 720,45 C960,0 1200,90 1440,45 L1440,90 L0,90 Z" fill="#6F5D58"/>
        </svg>
      </div>
    </section>
  );
}
