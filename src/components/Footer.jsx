import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      icon: <FaGithub />,
      url: 'https://github.com/trivikram17',
      color: '#00ff41'
    },
    {
      name: 'Email',
      icon: <FaEnvelope />,
      url: 'mailto:trivikramvarma@example.com',
      color: '#39ff14'
    },
  ];

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/skills' },
    { name: 'Projects', href: '/projects' },
  ];

  return (
    <footer className="bg-secondary py-12 relative overflow-hidden">
      {/* Background decoration */}
      <motion.div 
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-accent to-transparent"
        initial={{ width: 0 }}
        animate={{ width: 384 }}
        transition={{ duration: 1, delay: 0.2 }}
      />
      
      {/* Animated particles */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent/5 rounded-full blur-2xl"
      />
      <motion.div
        animate={{
          y: [0, 20, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-neon/5 rounded-full blur-2xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center space-y-8">
          {/* Logo/Name */}
          <Link to="/">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05, rotate: [-1, 1, -1, 0] }}
              className="text-3xl font-bold font-mono gradient-text cursor-pointer"
            >
              &lt;Trivikram Varma /&gt;
            </motion.div>
          </Link>

          {/* Social Links */}
          <motion.div 
            className="flex gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                whileHover={{ 
                  scale: 1.3, 
                  y: -5,
                  rotate: [0, -10, 10, 0],
                  color: social.color
                }}
                whileTap={{ scale: 0.9 }}
                className="text-2xl text-gray-400 transition-colors relative group"
                aria-label={social.name}
              >
                {social.icon}
                <motion.div
                  className="absolute -inset-2 bg-accent/20 rounded-full blur-md opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            className="flex flex-wrap justify-center gap-6 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {navLinks.map((link, index) => (
              <Link key={link.name} to={link.href}>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.1, 
                    color: '#00ff41',
                    y: -2
                  }}
                  className="text-gray-400 hover:text-accent transition-colors font-mono cursor-pointer"
                >
                  {link.name}
                </motion.div>
              </Link>
            ))}
          </motion.div>

          {/* Divider */}
          <motion.div 
            className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />

          {/* Copyright */}
          <motion.div 
            className="text-center text-gray-500 text-sm font-mono"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <p className="flex items-center justify-center gap-2 flex-wrap">
              <span className="text-accent">// </span>
              <span>© {currentYear} Trivikram Varma. Built with</span>
              <motion.span
                animate={{
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-accent inline-block"
              >
                <FaHeart />
              </motion.span>
              <span>using React & Framer Motion</span>
            </p>
          </motion.div>

          {/* Scroll to top hint */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center gap-2 text-xs text-gray-600 font-mono"
          >
            <motion.span
              animate={{ y: [-3, 0, -3] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <FaArrowUp />
            </motion.span>
            Scroll to top
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
