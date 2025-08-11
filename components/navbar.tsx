"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./logo";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map(item => item.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          scrolled
            ? "py-2"
            : "py-4"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-width-container px-4 sm:px-6 lg:px-8">
          <div className={cn(
            "relative rounded-2xl transition-all duration-500",
            scrolled
              ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl border border-white/20 dark:border-gray-700/20 shadow-lg shadow-purple-500/5"
              : "bg-white/40 dark:bg-gray-900/40 backdrop-blur-md"
          )}>
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
              {/* Logo */}
              <Link
                href="/"
                className="group flex items-center gap-3"
                aria-label="Go to homepage - Pooja Reddy K"
              >
                <Logo size="md" animated={true} />
                <span className="hidden sm:block font-bold text-lg sm:text-xl font-poppins bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Pooja Reddy K
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className="relative px-4 py-2 group min-h-[44px] flex items-center"
                    aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
                  >
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        layoutId="activeSection"
                        className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-xl"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className={cn(
                      "relative text-sm font-medium transition-all duration-300",
                      activeSection === item.href.substring(1)
                        ? "text-purple-600 dark:text-purple-400"
                        : "text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400"
                    )}>
                      {item.name}
                    </span>
                    {activeSection !== item.href.substring(1) && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 group-hover:w-full transition-all duration-300" />
                    )}
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="hidden md:flex items-center gap-3">
                {[
                  { href: "https://github.com/poojareddy", icon: Github },
                  { href: "https://www.linkedin.com/in/pooja-reddy-koppula/", icon: Linkedin },
                  { href: "mailto:poojareddy272001@gmail.com", icon: Mail },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 group min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={`Connect on ${social.icon.name?.replace('Icon', '') || 'social media'}`}
                  >
                    <social.icon className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" aria-hidden="true" />
                  </motion.a>
                ))}
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-3 min-h-[44px] min-w-[44px] bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl border border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 flex items-center justify-center"
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-5 w-5 text-purple-600" aria-hidden="true" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-5 w-5 text-purple-600" aria-hidden="true" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
            />
            
            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl shadow-2xl z-50 md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="p-6">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-bold text-xl font-poppins bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    Menu
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(false)}
                    className="p-3 min-h-[44px] min-w-[44px] bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center"
                    aria-label="Close mobile menu"
                  >
                    <X className="h-5 w-5 text-gray-600 dark:text-gray-400" aria-hidden="true" />
                  </motion.button>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="space-y-2" role="navigation" aria-label="Mobile navigation links">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleClick(e, item.href)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={cn(
                        "block px-4 py-4 min-h-[44px] rounded-xl font-medium transition-all duration-300 flex items-center",
                        activeSection === item.href.substring(1)
                          ? "bg-gradient-to-r from-purple-600/10 to-blue-600/10 text-purple-600 dark:text-purple-400"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                      )}
                      aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
                    >
                      {item.name}
                    </motion.a>
                  ))}
                </nav>

                {/* Mobile Social Links */}
                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-medium-contrast mb-4">Connect</p>
                  <div className="flex gap-3">
                    {[
                      { href: "https://github.com/poojareddy", icon: Github },
                      { href: "https://www.linkedin.com/in/pooja-reddy-koppula/", icon: Linkedin },
                      { href: "mailto:poojareddy272001@gmail.com", icon: Mail },
                    ].map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.href}
                        target={social.href.startsWith("mailto") ? undefined : "_blank"}
                        rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-3 min-h-[44px] min-w-[44px] bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/20 transition-all duration-300 group flex items-center justify-center"
                        aria-label={`Connect on ${social.icon.name?.replace('Icon', '') || 'social media'}`}
                      >
                        <social.icon className="h-5 w-5 text-gray-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" aria-hidden="true" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}