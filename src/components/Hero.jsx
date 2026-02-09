import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { HiArrowDown } from 'react-icons/hi';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      },
    },
  };

  const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center animated-gradient overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-neon/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div variants={itemVariants} className="mb-4 h-8 flex items-center justify-center">
          <span className="text-accent text-lg md:text-xl font-mono">
            <TypeAnimation
              sequence={[
                '$ initialized...', 
                500,
                '$ whoami', 
              ]}
              wrapper="span"
              speed={50}
              style={{ display: 'inline-block' }}
              repeat={0}
              cursor={false}
            />
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-mono mb-6"
        >
          <motion.span 
            className="gradient-text inline-block"
            animate={{
              textShadow: [
                '0 0 20px rgba(0, 255, 65, 0.5)',
                '0 0 40px rgba(0, 255, 65, 0.8)',
                '0 0 20px rgba(0, 255, 65, 0.5)',
              ]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Trivikram Varma
          </motion.span>
        </motion.h1>

        <motion.div variants={itemVariants} className="text-2xl md:text-4xl mb-8 h-20 font-mono">
          <TypeAnimation
            sequence={[
              '> Softwere Dev...', // Typo
              500,
              '> Software Developer',
              2000,
              '> AI & ML Entusiast', // Typo
              500,
              '> AI & ML Enthusiast',
              2000,
              '> Problem Sovler', // Typo
              500,
              '> Problem Solver',
              2000,
              '> Full Stack Developer',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-gray-400"
          />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto mb-10 font-mono"
        >
          <span className="text-accent">// </span>B.Tech in Computer Science @ KLU
          <br />
          <span className="text-accent">// </span>Building innovative solutions with modern tech
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <Link to="/projects">
            <motion.div
              whileHover={{ scale: 1.05, borderColor: '#00ff41', backgroundColor: 'rgba(0, 255, 65, 0.1)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-gray-700 hover:border-accent rounded-lg text-gray-400 hover:text-accent font-semibold font-mono transition-all duration-300 cursor-pointer"
            >
              View Projects
            </motion.div>
          </Link>
          <Link to="/about">
            <motion.div
              whileHover={{ scale: 1.05, borderColor: '#00ff41' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass rounded-lg border-2 border-gray-800 text-gray-500 hover:text-accent font-semibold font-mono transition-all duration-300 cursor-pointer"
            >
              About Me
            </motion.div>
          </Link>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center gap-6 mb-12">
          <motion.a
            href="https://github.com/trivikram17"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ 
              scale: 1.3, 
              color: '#00ff41',
              rotate: [0, -10, 10, 0]
            }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-accent transition-colors text-3xl relative group"
          >
            <FaGithub />
            <motion.div
              className="absolute -inset-3 bg-accent/20 rounded-full blur-md opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
          </motion.a>
          <motion.a
            href="mailto:trivikramvarma@example.com"
            whileHover={{ 
              scale: 1.3, 
              color: '#00ff41',
              rotate: [0, -10, 10, 0]
            }}
            whileTap={{ scale: 0.9 }}
            className="text-gray-400 hover:text-accent transition-colors text-3xl relative group"
          >
            <FaEnvelope />
            <motion.div
              className="absolute -inset-3 bg-accent/20 rounded-full blur-md opacity-0 group-hover:opacity-100"
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
