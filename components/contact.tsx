"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { personalInfo } from "@/lib/data";
import { Mail, MapPin, Linkedin, Github, Send, MessageCircle, Clock, Globe, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission delay
    setTimeout(() => {
      const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`;
      window.location.href = mailtoLink;
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="contact" className="py-20 gradient-bg relative overflow-hidden" aria-labelledby="contact-heading">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-40 h-40 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-pink-500 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="max-width-container px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="contact-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 font-poppins text-heading">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-readable text-medium-contrast max-w-2xl mx-auto px-2">
            Ready to transform your data challenges into business opportunities? Let&apos;s discuss how we can work together
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-8 sm:gap-12"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold mb-6 font-poppins text-subheading">
                Get In <span className="gradient-text-subtle">Touch</span>
              </h3>
              <p className="text-readable text-medium-contrast mb-8">
                I&apos;m always excited to discuss data analytics opportunities, collaborative projects, 
                or share insights about transforming data into actionable business value. 
                Whether you&apos;re looking for consulting, have a project in mind, or just want to connect, 
                I&apos;d love to hear from you!
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              <motion.a
                href={`mailto:${personalInfo.email}`}
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 card-glass rounded-2xl hover-glow group transition-all"
                aria-label={`Send email to ${personalInfo.email}`}
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl text-white shadow-lg"
                >
                  <Mail className="h-6 w-6" />
                </motion.div>
                <div>
                  <p className="text-sm text-medium-contrast mb-1">Email Address</p>
                  <p className="font-semibold text-base sm:text-lg group-hover:gradient-text-subtle transition-all">
                    {personalInfo.email}
                  </p>
                  <p className="text-xs text-medium-contrast">Click to send an email</p>
                </div>
              </motion.a>

              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 card-glass rounded-2xl hover-glow group transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="p-4 bg-gradient-to-br from-green-500 to-teal-500 rounded-xl text-white shadow-lg"
                >
                  <MapPin className="h-6 w-6" />
                </motion.div>
                <div>
                  <p className="text-sm text-medium-contrast mb-1">Current Location</p>
                  <p className="font-semibold text-base sm:text-lg">{personalInfo.location}</p>
                  <p className="text-xs text-medium-contrast">Available for remote work</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex items-center gap-4 sm:gap-6 p-4 sm:p-6 card-glass rounded-2xl hover-glow group transition-all"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="p-4 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl text-white shadow-lg"
                >
                  <Clock className="h-6 w-6" />
                </motion.div>
                <div>
                  <p className="text-sm text-medium-contrast mb-1">Response Time</p>
                  <p className="font-semibold text-base sm:text-lg">Within 24 hours</p>
                  <p className="text-xs text-medium-contrast">Usually much faster!</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-medium-contrast mb-6 flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Connect on social platforms
              </p>
              <div className="flex gap-4">
                {[
                  { href: personalInfo.linkedin, icon: Linkedin, label: "LinkedIn", color: "from-blue-600 to-blue-700" },
                  { href: personalInfo.github, icon: Github, label: "GitHub", color: "from-gray-700 to-gray-800" },
                ].map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className={`p-4 bg-gradient-to-br ${social.color} rounded-xl text-white shadow-lg hover:shadow-xl transition-all group relative min-h-[44px] min-w-[44px] flex items-center justify-center`}
                    aria-label={`Connect with me on ${social.label}`}
                  >
                    <social.icon className="h-6 w-6" aria-hidden="true" />
                    <motion.span
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-medium-contrast whitespace-nowrap"
                    >
                      {social.label}
                    </motion.span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <div className="card-glass rounded-2xl p-6 sm:p-8 hover-glow">
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="h-6 w-6 text-primary" />
                <h3 className="text-lg sm:text-xl font-bold font-poppins text-subheading">
                  Send a Message
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <motion.div
                    whileFocus={{ scale: 1.02 }}
                    className="space-y-2"
                  >
                    <label htmlFor="name" className="block text-sm font-medium text-high-contrast">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input-modern min-h-[44px]"
                      placeholder="John Doe"
                    />
                  </motion.div>

                  <motion.div
                    whileFocus={{ scale: 1.02 }}
                    className="space-y-2"
                  >
                    <label htmlFor="email" className="block text-sm font-medium text-high-contrast">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input-modern min-h-[44px]"
                      placeholder="john@example.com"
                    />
                  </motion.div>
                </div>

                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="space-y-2"
                >
                  <label htmlFor="subject" className="block text-sm font-medium text-high-contrast">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="input-modern min-h-[44px]"
                    placeholder="Data Analytics Collaboration"
                  />
                </motion.div>

                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  className="space-y-2"
                >
                  <label htmlFor="message" className="block text-sm font-medium text-high-contrast">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="input-modern resize-none min-h-[88px]"
                    placeholder="Tell me about your project, opportunity, or just say hello! I'm excited to hear from you."
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full relative overflow-hidden group min-h-[44px]"
                >
                  <motion.div
                    initial={{ x: -100 }}
                    animate={{ x: isSubmitting ? 0 : -100 }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <motion.div
                    animate={{ rotate: isSubmitting ? 360 : 0 }}
                    transition={{ duration: 1, repeat: isSubmitting ? Infinity : 0 }}
                    className="inline-flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send className="h-5 w-5" />
                    )}
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </motion.div>
                  <Sparkles className="inline-block h-4 w-4 ml-2 text-white/80" />
                </motion.button>

                <p className="text-xs text-medium-contrast text-center">
                  This form will open your default email client with a pre-filled message
                </p>
              </form>
            </div>
          </motion.div>
        </motion.div>

        {/* Additional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-3xl p-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 font-poppins text-subheading">
              Ready to Start a <span className="gradient-text">Project</span>?
            </h3>
            <p className="text-readable text-medium-contrast mb-6 max-w-2xl mx-auto">
              Whether you need data strategy consulting, analytics implementation, or custom dashboard development, 
              I&apos;m here to help turn your data into actionable insights.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a
                href={`mailto:${personalInfo.email}?subject=Project Consultation Request`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary min-h-[44px] w-full sm:w-auto flex items-center justify-center"
                aria-label="Schedule a consultation via email"
              >
                Schedule Consultation
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary min-h-[44px] w-full sm:w-auto flex items-center justify-center"
                aria-label="Connect with me on LinkedIn"
              >
                Connect on LinkedIn
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}