"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { experience } from "@/lib/data";
import { Calendar, MapPin, Building, ChevronDown, Star, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const timelineItemVariants = {
    hidden: { opacity: 0, y: 50 },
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
    <section id="experience" className="py-20 gradient-bg relative overflow-hidden" aria-labelledby="experience-heading">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-width-container px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="experience-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 font-poppins text-heading">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-readable text-medium-contrast max-w-2xl mx-auto px-2">
            Transforming data challenges into business opportunities through strategic analytics and innovative solutions
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative max-w-5xl mx-auto"
        >
          {/* Animated timeline line */}
          <div className="absolute left-6 sm:left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1">
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: "100%" } : { height: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="w-full bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500 rounded-full"
            />
          </div>
          
          {experience.map((exp, index) => {
            const isExpanded = expandedIndex === index;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={timelineItemVariants}
                className={`relative mb-12 sm:mb-16 ${
                  isEven ? "md:pr-[52%] md:text-right" : "md:pl-[52%]"
                }`}
              >
                {/* Timeline node */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={inView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                  transition={{ delay: 0.8 + index * 0.2, duration: 0.5 }}
                  className="absolute left-6 sm:left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-1/2 top-8 sm:top-12"
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full border-4 border-white dark:border-gray-900 shadow-lg glow-purple">
                    <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                    </div>
                  </div>
                </motion.div>
                
                {/* Content card */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`ml-16 sm:ml-20 md:ml-0 card-glass rounded-2xl p-4 sm:p-6 md:p-8 hover-glow cursor-pointer relative group ${
                    isExpanded ? 'ring-2 ring-purple-500/50' : ''
                  }`}
                  onClick={() => setExpandedIndex(isExpanded ? null : index)}
                >
                  {/* Header section */}
                  <div className={`flex flex-col sm:flex-row sm:flex-wrap items-start justify-between gap-3 sm:gap-4 mb-4 sm:mb-6 ${
                    isEven ? "md:flex-row-reverse md:text-right" : ""
                  }`}>
                    <div className={`flex-1 ${isEven ? "md:text-right" : ""}`}>
                      <div className={`flex flex-wrap gap-3 mb-3 text-sm ${
                        isEven ? "md:justify-end" : ""
                      }`}>
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full font-medium">
                          <Calendar className="h-3 w-3" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>
                      
                      <h3 className="text-xl sm:text-2xl font-bold mb-2 font-poppins gradient-text-subtle text-subheading">
                        {exp.title}
                      </h3>
                      <p className="text-base sm:text-lg font-semibold mb-3 flex items-center gap-2 text-foreground">
                        <Building className="h-5 w-5 text-purple-500" />
                        {exp.company}
                      </p>
                      <p className="text-readable text-medium-contrast">
                        {exp.description}
                      </p>
                    </div>

                    {/* Expand indicator */}
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 p-2 min-h-[44px] min-w-[44px] hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-full transition-colors flex items-center justify-center sm:self-start"
                    >
                      <ChevronDown className="h-5 w-5 text-purple-500" />
                    </motion.div>
                  </div>

                  {/* Key achievements preview */}
                  <div className={`mb-4 ${isEven ? "md:text-right" : ""}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                        Key Impact
                      </span>
                    </div>
                    <ul className={`space-y-2 text-xs sm:text-sm ${isEven ? "md:text-right" : ""}`}>
                      {exp.achievements.slice(0, isExpanded ? exp.achievements.length : 3).map((achievement, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="text-medium-contrast flex items-start gap-2"
                        >
                          <Star className="h-3 w-3 text-amber-500 mt-0.5 flex-shrink-0" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Expand/Collapse content */}
                  <motion.div
                    initial={false}
                    animate={{ height: isExpanded ? "auto" : 0, opacity: isExpanded ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    {exp.achievements.length > 3 && !isExpanded && (
                      <div className={`pt-4 border-t border-border/50 ${isEven ? "md:text-right" : ""}`}>
                        <button 
                          className="text-sm text-primary hover:text-primary/80 font-medium min-h-[44px] px-2 py-1 rounded focus:outline-2 focus:outline-primary"
                          aria-label={`Click to view ${exp.achievements.length - 3} more achievements for ${exp.title}`}
                        >
                          Click to view {exp.achievements.length - 3} more achievements
                        </button>
                      </div>
                    )}
                  </motion.div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Summary stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
              {[
                { value: "3+", label: "Years Experience", color: "purple" },
                { value: "$5M+", label: "Business Value", color: "blue" },
                { value: "1000+", label: "Users Impacted", color: "pink" },
                { value: "40%", label: "Avg Improvement", color: "green" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  className="card-glass rounded-xl p-3 sm:p-4 hover-glow text-center"
                >
                  <div className={`text-xl sm:text-2xl font-bold mb-1 text-${stat.color}-500`}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}