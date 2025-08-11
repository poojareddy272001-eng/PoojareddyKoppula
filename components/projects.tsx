"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { projects } from "@/lib/data";
import { TrendingUp, Target, DollarSign, ExternalLink, ChevronRight, Sparkles, Zap, Award, Users } from "lucide-react";
import { useState } from "react";
import CountUp from "react-countup";

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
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

  const projectVariants = {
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

  const getGradientByIndex = (index: number) => {
    const gradients = [
      "from-purple-500 to-pink-500",
      "from-blue-500 to-cyan-500", 
      "from-green-500 to-emerald-500",
      "from-orange-500 to-red-500",
      "from-indigo-500 to-purple-500",
      "from-teal-500 to-blue-500",
    ];
    return gradients[index % gradients.length];
  };

  return (
    <section id="projects" className="py-20 gradient-bg relative overflow-hidden" aria-labelledby="projects-heading">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-40 left-20 w-24 h-24 bg-purple-500 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-32 h-32 bg-blue-500 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute top-60 right-40 w-20 h-20 bg-pink-500 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="max-width-container px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="projects-heading" className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 font-poppins text-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-readable text-medium-contrast max-w-2xl mx-auto px-2">
            Transformative data solutions that drive measurable business outcomes and strategic growth
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
        >
          {projects.map((project, index) => {
            const isHovered = hoveredProject === index;
            const isSelected = selectedProject === index;
            const gradient = getGradientByIndex(index);

            return (
              <motion.div
                key={index}
                variants={projectVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                onHoverStart={() => setHoveredProject(index)}
                onHoverEnd={() => setHoveredProject(null)}
                onClick={() => setSelectedProject(isSelected ? null : index)}
                className="card-glass rounded-2xl overflow-hidden hover-glow cursor-pointer group relative w-full"
              >
                {/* Project image placeholder with gradient */}
                <div className={`h-32 sm:h-40 md:h-48 bg-gradient-to-br ${gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: isHovered ? 1.1 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="text-white/80 text-3xl sm:text-4xl md:text-6xl">
                      {index === 0 && "👥"}
                      {index === 1 && "📊"}
                      {index === 2 && "💰"}
                      {index === 3 && "📈"}
                      {index === 4 && "🔒"}
                      {index === 5 && "🏥"}
                    </div>
                  </motion.div>

                  {/* Impact badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                    <Sparkles className="inline h-3 w-3 mr-1" />
                    High Impact
                  </div>

                  {/* Expand button */}
                  <motion.div
                    animate={{ rotate: isSelected ? 45 : 0 }}
                    className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-lg sm:text-xl font-bold mb-2 font-poppins group-hover:gradient-text-subtle transition-all text-subheading">
                      {project.title}
                    </h3>
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${gradient} text-white`}>
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {project.impact}
                    </div>
                  </div>

                  <p className="text-readable text-medium-contrast mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech stack preview */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 sm:px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 sm:px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 text-purple-700 dark:text-purple-300 rounded-lg text-xs font-medium">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Quick metrics */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-border/50">
                    {Object.entries(project.metrics).slice(0, 3).map(([key, value], idx) => (
                      <div key={idx} className="text-center">
                        <p className="text-xs text-medium-contrast capitalize mb-1 truncate">{key}</p>
                        <p className="font-bold text-xs sm:text-sm gradient-text-subtle">{value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Expanded content */}
                  <motion.div
                    initial={false}
                    animate={{ 
                      height: isSelected ? "auto" : 0,
                      opacity: isSelected ? 1 : 0 
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 sm:pt-4 border-t border-border/50 mt-3 sm:mt-4">
                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Award className="h-4 w-4 text-amber-500" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-medium-contrast mb-4">
                        {project.achievements.map((achievement, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-start gap-2"
                          >
                            <ChevronRight className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>

                      <h4 className="font-semibold mb-3 flex items-center gap-2">
                        <Zap className="h-4 w-4 text-blue-500" />
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {project.technologies.map((tech, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className={`px-2 sm:px-3 py-1 bg-gradient-to-r ${gradient} text-white rounded-lg text-xs font-medium`}
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Click indicator */}
                  {!isSelected && (
                    <div className="mt-3 sm:mt-4 text-center">
                      <span className="text-xs text-medium-contrast">
                        Click to explore details
                      </span>
                    </div>
                  )}
                </div>

                {/* Hover glow effect */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${gradient} opacity-5 pointer-events-none`}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Impact Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-3xl p-6 sm:p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-2 font-poppins text-subheading">
              Cumulative <span className="gradient-text">Impact</span>
            </h3>
            <p className="text-readable text-medium-contrast">
              Measurable business outcomes delivered through data-driven solutions
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              { icon: DollarSign, value: "5", suffix: "M+", label: "Revenue Generated", color: "text-green-500" },
              { icon: TrendingUp, value: "40", suffix: "%", label: "Avg. Efficiency Gain", color: "text-blue-500" },
              { icon: Target, value: "94", suffix: "%", label: "Avg. Accuracy", color: "text-purple-500" },
              { icon: Users, value: "1.5", suffix: "M+", label: "Cost Savings", color: "text-orange-500" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center card-glass rounded-xl p-4 sm:p-6 hover-glow"
              >
                <stat.icon className={`h-8 w-8 sm:h-10 sm:w-10 mx-auto mb-2 sm:mb-3 ${stat.color}`} />
                <div className="text-2xl sm:text-3xl font-bold mb-1">
                  {stat.value.includes('.') ? (
                    <>
                      {inView && <CountUp end={parseFloat(stat.value)} decimals={1} duration={2} delay={1 + index * 0.1} />}
                      {stat.suffix}
                    </>
                  ) : (
                    <>
                      {inView && <CountUp end={parseInt(stat.value)} duration={2} delay={1 + index * 0.1} />}
                      {stat.suffix}
                    </>
                  )}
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