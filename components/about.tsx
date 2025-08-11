"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { 
  CheckCircle, 
  Target, 
  Zap, 
  TrendingUp, 
  Award,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Sparkles
} from "lucide-react";
import { useInView } from "react-intersection-observer";

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const quickFacts = [
    {
      icon: GraduationCap,
      label: "Current Focus",
      value: "MS in Management Information Systems",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Briefcase,
      label: "Experience",
      value: "3+ Years in Data Analytics",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      label: "Specialization",
      value: "Business Intelligence & Predictive Analytics",
      gradient: "from-pink-500 to-orange-500"
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const highlights = [
    { text: personalInfo.highlights[0], icon: TrendingUp },
    { text: personalInfo.highlights[1], icon: Zap },
    { text: personalInfo.highlights[2], icon: Award },
    { text: personalInfo.highlights[3], icon: CheckCircle }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden" aria-labelledby="about-heading">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-300/10 to-pink-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-300/10 to-cyan-300/10 rounded-full blur-3xl" />
      </div>

      <div className="max-width-container px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-block mb-4"
            >
              <div className="p-3 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
            </motion.div>
            <h2 id="about-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold font-poppins mb-4 text-heading">
              About <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-readable text-medium-contrast max-w-2xl mx-auto px-2">
              Transforming raw data into strategic insights that drive business growth
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-start">
            {/* Left side - Summary and Highlights */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-8"
            >
              {/* Summary Card */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/20 dark:border-gray-700/20">
                  <h3 className="text-xl sm:text-2xl font-semibold font-poppins mb-4 text-subheading text-high-contrast">
                    Professional Summary
                  </h3>
                  <p className="text-readable text-medium-contrast">
                    {personalInfo.summary}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    whileHover={{ x: 5 }}
                    className="group flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-700/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300"
                  >
                    <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <highlight.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-readable text-medium-contrast flex-1">
                      {highlight.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right side - Quick Facts Grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="grid grid-cols-1 gap-4 sm:gap-6"
            >
              {quickFacts.map((fact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ 
                    delay: 0.6 + index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${fact.gradient} rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                  <div className="relative h-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/20 dark:border-gray-700/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300">
                    <div className={`w-12 h-12 bg-gradient-to-br ${fact.gradient} rounded-xl flex items-center justify-center mb-4`}>
                      <fact.icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-sm font-medium text-medium-contrast mb-2">
                      {fact.label}
                    </p>
                    <p className="text-base sm:text-lg font-semibold text-high-contrast">
                      {fact.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-readable text-medium-contrast mb-6">
              Ready to transform your data into actionable insights?
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 min-h-[44px] bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-2xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              aria-label="Connect with me to discuss data analytics opportunities"
            >
              Let's Connect
              <Sparkles className="h-5 w-5" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}