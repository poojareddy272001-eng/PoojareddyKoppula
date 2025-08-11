"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { ArrowDown, Sparkles, TrendingUp, Users, ChevronRight, BarChart3, Database, Brain } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20" role="main" aria-label="Hero section">
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-transparent to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20" />
        <div
          className="absolute inset-0 opacity-30 hidden sm:block"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, hsl(var(--primary) / 0.15), transparent 50%)`,
          }}
        />
      </div>

      {/* Animated floating shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-2 sm:left-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 30, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 right-2 sm:right-10 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-1/2 left-1/3 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 bg-gradient-to-br from-pink-400/10 to-purple-400/10 rounded-full blur-3xl hidden sm:block"
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      <div className="max-width-container px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Animated badge */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="inline-block mb-8"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full blur-lg group-hover:blur-xl transition-all duration-300 opacity-70" />
              <div className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 dark:bg-gray-900/90 border border-purple-200 dark:border-purple-800">
                <Sparkles className="h-4 w-4 text-purple-600 animate-pulse" />
                <span className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Data Analyst & Business Intelligence Expert
                </span>
              </div>
            </div>
          </motion.div>

          {/* Main heading with animated text */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 sm:mb-8 font-poppins text-heading"
          >
            <span className="block text-gray-900 dark:text-gray-100 mb-2">Hi, I'm</span>
            <span className="relative inline-block">
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 blur-2xl opacity-50"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <span className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
                {personalInfo.name}
              </span>
            </span>
          </motion.h1>

          {/* Animated tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-readable text-lg sm:text-xl md:text-2xl lg:text-3xl text-medium-contrast mb-8 sm:mb-12 max-w-4xl mx-auto px-2"
          >
            {personalInfo.tagline}
          </motion.p>

          {/* Animated stats cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto mb-8 sm:mb-12"
          >
            {[
              { 
                icon: TrendingUp, 
                label: "Business Impact", 
                value: personalInfo.highlights[0],
                gradient: "from-purple-500 to-pink-500",
                delay: 0
              },
              { 
                icon: BarChart3, 
                label: "KPI Improvement", 
                value: personalInfo.highlights[1],
                gradient: "from-blue-500 to-cyan-500",
                delay: 0.1
              },
              { 
                icon: Users, 
                label: "Users Served", 
                value: personalInfo.highlights[3],
                gradient: "from-pink-500 to-orange-500",
                delay: 0.2
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ 
                  delay: 1 + item.delay,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`} />
                <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-white/20 dark:border-gray-700/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300">
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.gradient} rounded-xl flex items-center justify-center mb-4 mx-auto`}>
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-medium-contrast mb-1">{item.label}</p>
                  <p className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 min-h-[44px] rounded-2xl font-semibold text-white overflow-hidden transition-all duration-300 w-full sm:w-auto"
              aria-label="View my data analysis and business intelligence projects"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-[length:200%_auto] animate-gradient-shift" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
              <span className="relative">View My Projects</span>
              <ChevronRight className="relative h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 min-h-[44px] rounded-2xl font-semibold overflow-hidden transition-all duration-300 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-2 border-purple-300 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-600 w-full sm:w-auto"
              aria-label="Get in touch to discuss data analytics opportunities"
            >
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Get In Touch
              </span>
              <ChevronRight className="h-5 w-5 text-purple-600 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Tech stack floating icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-12 sm:mt-16 mb-20 flex justify-center gap-4 sm:gap-8 relative z-10"
          >
            {[Database, Brain, BarChart3].map((Icon, index) => {
              const ariaLabels = ['Database Management', 'Machine Learning & AI', 'Data Visualization'];
              return (
                <motion.div
                  key={index}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                    ease: "easeInOut",
                  }}
                  className="p-2 sm:p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl border border-purple-200 dark:border-purple-800"
                  role="img"
                  aria-label={ariaLabels[index]}
                >
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block z-30"
        >
          <a href="#about" className="group flex flex-col items-center gap-2" aria-label="Scroll down to learn more about my background">
            <span className="text-sm text-medium-contrast">Scroll to explore</span>
            <div className="p-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border border-purple-200 dark:border-purple-800 group-hover:border-purple-400 dark:group-hover:border-purple-600 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center">
              <ArrowDown className="h-5 w-5 text-purple-600 dark:text-purple-400 animate-bounce" aria-hidden="true" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}