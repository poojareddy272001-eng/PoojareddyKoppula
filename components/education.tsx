"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { education, certifications, achievements } from "@/lib/data";
import { GraduationCap, Award, Trophy, Calendar, MapPin, BookOpen, Star, Sparkles } from "lucide-react";

export default function Education() {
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
    <section id="education" className="py-20 relative overflow-hidden" aria-labelledby="education-heading">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full grid-pattern"></div>
      </div>

      <div className="max-width-container px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="education-heading" className="text-4xl md:text-5xl font-bold mb-4 font-poppins text-heading">
            Education & <span className="gradient-text">Credentials</span>
          </h2>
          <p className="text-readable text-medium-contrast max-w-2xl mx-auto">
            Academic foundation and professional certifications that drive analytical excellence
          </p>
        </motion.div>

        {/* Education Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mb-16"
        >
          <div className="grid lg:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="card-glass rounded-2xl p-8 hover-glow group relative overflow-hidden"
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start gap-6 mb-6">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl text-white shadow-lg"
                    >
                      <GraduationCap className="h-8 w-8" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 font-poppins group-hover:gradient-text-subtle transition-all text-subheading">
                        {edu.degree}
                      </h3>
                      <p className="text-lg font-semibold text-primary mb-3">
                        {edu.school}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-4 mb-6">
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <span className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full font-medium">
                        <MapPin className="h-3 w-3" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full font-medium">
                        <Calendar className="h-3 w-3" />
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full font-medium">
                        <Star className="h-3 w-3" />
                        GPA: {edu.gpa}
                      </span>
                    </div>
                  </div>

                  {/* Coursework */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <BookOpen className="h-4 w-4 text-primary" />
                      <p className="font-semibold text-sm">Key Coursework</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + idx * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-white dark:hover:bg-gray-700 transition-all shadow-sm"
                        >
                          {course}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 font-poppins text-subheading">
              Professional <span className="gradient-text">Certifications</span>
            </h3>
            <p className="text-readable text-medium-contrast">
              Industry-recognized credentials demonstrating technical expertise
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="card-glass rounded-xl p-4 sm:p-6 hover-glow text-center group cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="mb-4"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                    <Award className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                </motion.div>
                <h4 className="font-bold text-xs sm:text-sm mb-2 font-poppins group-hover:gradient-text-subtle transition-all text-subheading">
                  {cert.name}
                </h4>
                <p className="text-xs text-medium-contrast mb-1">
                  {cert.issuer}
                </p>
                <p className="text-xs text-primary font-semibold">
                  {cert.year}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 font-poppins text-subheading">
              Achievements & <span className="gradient-text">Recognition</span>
            </h3>
            <p className="text-readable text-medium-contrast">
              Notable accomplishments and industry recognition
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 + index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="relative group"
              >
                <div className="card-glass rounded-2xl p-4 sm:p-6 hover-glow relative overflow-hidden">
                  {/* Background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                  <div className="relative z-10 flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                      className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl text-white shadow-lg"
                    >
                      <Trophy className="h-6 w-6" />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="text-base sm:text-lg font-bold mb-2 font-poppins group-hover:gradient-text-subtle transition-all text-subheading">
                        {achievement.title}
                      </h4>
                      <p className="text-readable text-medium-contrast mb-3">
                        {achievement.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-3 w-3 text-primary" />
                        <p className="text-sm text-primary font-semibold">
                          {achievement.year}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
              {[
                { value: "2", label: "Degrees", color: "text-purple-500" },
                { value: "5", label: "Certifications", color: "text-blue-500" },
                { value: "4", label: "Achievements", color: "text-green-500" },
                { value: "3.8", label: "Avg GPA", color: "text-orange-500" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.4 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div className={`text-2xl sm:text-3xl font-bold mb-1 ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-medium-contrast">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}