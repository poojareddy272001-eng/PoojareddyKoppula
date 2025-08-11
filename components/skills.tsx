"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { skills } from "@/lib/data";
import { Code, Database, Cloud, BarChart, Brain, Briefcase, Zap, Award } from "lucide-react";
import { useState } from "react";
import CountUp from "react-countup";

const iconMap: { [key: string]: React.ElementType } = {
  "Programming & Query Languages": Code,
  "Data Visualization & BI": BarChart,
  "Databases & Big Data": Database,
  "Cloud & Automation": Cloud,
  "Statistical Analysis & ML": Brain,
  "Business Domains": Briefcase,
};

const colorMap: { [key: string]: string } = {
  "Programming & Query Languages": "from-purple-500 to-pink-500",
  "Data Visualization & BI": "from-blue-500 to-cyan-500", 
  "Databases & Big Data": "from-green-500 to-emerald-500",
  "Cloud & Automation": "from-orange-500 to-red-500",
  "Statistical Analysis & ML": "from-indigo-500 to-purple-500",
  "Business Domains": "from-teal-500 to-blue-500",
};

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden" aria-labelledby="skills-heading">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full dot-pattern"></div>
      </div>

      <div className="max-width-container px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="skills-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 font-poppins text-heading">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-readable text-medium-contrast max-w-2xl mx-auto px-2">
            Comprehensive skill set spanning data analysis, visualization, and strategic business intelligence
          </p>
        </motion.div>

        {/* Skills Categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
        >
          {Object.entries(skills).map(([category, items], index) => {
            const Icon = iconMap[category] || Code;
            const gradient = colorMap[category] || "from-purple-500 to-blue-500";
            const isHovered = hoveredCategory === category;

            return (
              <motion.div
                key={category}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                onHoverStart={() => setHoveredCategory(category)}
                onHoverEnd={() => setHoveredCategory(null)}
                className="card-glass rounded-2xl p-4 sm:p-6 hover-glow group cursor-pointer relative overflow-hidden"
              >
                {/* Background gradient overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 0.1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-2xl`}
                />

                {/* Header */}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className={`p-3 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
                    >
                      <Icon className="h-6 w-6" />
                    </motion.div>
                    <h3 className="font-bold text-base sm:text-lg font-poppins text-subheading text-high-contrast group-hover:text-white transition-colors">
                      {category}
                    </h3>
                  </div>
                  
                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          delay: index * 0.1 + idx * 0.03,
                          duration: 0.3 
                        }}
                        whileHover={{ scale: 1.05 }}
                        className="px-2 sm:px-3 py-1.5 sm:py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 rounded-lg text-xs sm:text-sm font-medium hover:bg-white dark:hover:bg-gray-700 transition-all shadow-sm group-hover:bg-white/90 dark:group-hover:bg-gray-800/90"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Skill count indicator */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  className="absolute top-3 sm:top-4 right-3 sm:right-4 bg-white/20 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300"
                >
                  {items.length}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Proficiency Meters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-3xl p-6 sm:p-8 mb-12 sm:mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-2 font-poppins text-subheading">
              Core <span className="gradient-text">Proficiencies</span>
            </h3>
            <p className="text-readable text-medium-contrast">
              Expertise levels in key technologies driving business impact
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-5xl mx-auto">
            {[
              { name: "SQL", level: 95, icon: "🗄️", description: "Advanced queries & optimization" },
              { name: "Python", level: 90, icon: "🐍", description: "Data science & automation" },
              { name: "Power BI", level: 92, icon: "📊", description: "Business intelligence" },
              { name: "Tableau", level: 88, icon: "📈", description: "Data visualization" },
            ].map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="text-center group"
              >
                {/* Icon and name */}
                <div className="mb-3 sm:mb-4">
                  <div className="text-2xl sm:text-4xl mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-sm sm:text-lg font-poppins">
                    {item.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-medium-contrast mb-2 sm:mb-3">
                    {item.description}
                  </p>
                </div>

                {/* Circular progress */}
                <div className="relative w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-3 sm:mb-4">
                  <svg className="w-16 h-16 sm:w-24 sm:h-24 transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      className="text-gray-200 dark:text-gray-700 sm:hidden"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      className="text-gray-200 dark:text-gray-700 hidden sm:block"
                    />
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="26"
                      stroke="url(#gradient)"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 26}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
                      animate={inView ? {
                        strokeDashoffset: 2 * Math.PI * 26 * (1 - item.level / 100)
                      } : {}}
                      transition={{
                        duration: 1.5,
                        delay: 0.9 + index * 0.1,
                        ease: "easeOut"
                      }}
                      className="sm:hidden"
                    />
                    <motion.circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="url(#gradient)"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                      animate={inView ? {
                        strokeDashoffset: 2 * Math.PI * 40 * (1 - item.level / 100)
                      } : {}}
                      transition={{
                        duration: 1.5,
                        delay: 0.9 + index * 0.1,
                        ease: "easeOut"
                      }}
                      className="hidden sm:block"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="50%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm sm:text-xl font-bold gradient-text">
                      {inView && <CountUp end={item.level} duration={1.5} delay={0.9 + index * 0.1} />}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              { icon: Zap, value: "50+", label: "Technologies", color: "text-yellow-500" },
              { icon: Award, value: "5", label: "Certifications", color: "text-blue-500" },
              { icon: Code, value: "3+", label: "Years Experience", color: "text-purple-500" },
              { icon: BarChart, value: "1000+", label: "Projects Delivered", color: "text-green-500" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="card-glass rounded-xl p-3 sm:p-6 hover-glow text-center"
              >
                <stat.icon className={`h-6 w-6 sm:h-8 sm:w-8 mx-auto mb-2 sm:mb-3 ${stat.color}`} />
                <div className="text-lg sm:text-2xl font-bold mb-1">
                  {inView && <CountUp end={parseInt(stat.value)} duration={2} delay={1 + index * 0.1} />}
                  {stat.value.includes('+') && '+'}
                </div>
                <div className="text-xs sm:text-sm text-medium-contrast">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}