import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGraduationCap, FaCode, FaLightbulb, FaRocket } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const education = [
    {
      degree: 'B.Tech in Computer Science',
      institution: 'Koneru Lakshmaiah University',
      period: '2024 - 2028',
      icon: <FaGraduationCap />,
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary relative overflow-hidden">
      {/* Animated Background decoration */}
      <motion.div 
        style={{ y }}
        className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" 
      />
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-neon/5 rounded-full blur-3xl" 
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl"
      />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-accent">
              <TypeAnimation
                sequence={[
                  '// Abt..', 
                  500,
                  '// About', 
                ]}
                wrapper="span"
                speed={50}
                cursor={false}
              />{' '}
            </span>
            <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div 
              className="glass p-8 rounded-2xl transition-all duration-300 group"
              whileHover={{ 
                scale: 1.02,
                borderColor: '#00ff41',
                boxShadow: '0 0 30px rgba(0, 255, 65, 0.3)'
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                <motion.div 
                  className="text-4xl text-accent"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  <FaCode />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3 font-mono">Professional Summary</h3>
                  <p className="text-gray-500 leading-relaxed">
                    A passionate software developer with expertise in building web applications 
                    and exploring cutting-edge AI/ML technologies. Committed to writing clean, 
                    efficient code and solving complex problems with innovative solutions.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="glass p-8 rounded-2xl transition-all duration-300 group"
              whileHover={{ 
                scale: 1.02,
                borderColor: '#00ff41',
                boxShadow: '0 0 30px rgba(0, 255, 65, 0.3)'
              }}
            >
              <div className="flex items-start gap-4">
                <motion.div 
                  className="text-4xl text-neon"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  animate={{ 
                    opacity: [0.7, 1, 0.7],
                  }}
                  style={{
                    transition: "opacity 2s ease-in-out"
                  }}
                >
                  <FaLightbulb />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">What I Do</h3>
                  <motion.p 
                    className="text-gray-400 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    I specialize in full-stack development using modern frameworks like React.js 
                    and Node.js, while also diving deep into AI/ML applications. My focus is on 
                    creating user-centric applications that make a real-world impact.
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <motion.h3 
              className="text-2xl font-semibold mb-8 text-center md:text-left flex items-center justify-center md:justify-start gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              Education <span className="gradient-text">Timeline</span>
              <motion.span
                variants={floatingVariants}
                animate="animate"
                className="text-accent"
              >
                <FaRocket />
              </motion.span>
            </motion.h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.2, duration: 0.6 }}
                  whileHover={{ 
                    scale: 1.03, 
                    x: 10,
                    boxShadow: '0 0 30px rgba(0, 255, 65, 0.3)'
                  }}
                  className="glass p-6 rounded-xl relative overflow-hidden group"
                >
                  {/* Animated border */}
                  <motion.div 
                    className="absolute inset-0 border-2 border-transparent rounded-xl"
                    whileHover={{ borderColor: '#00ff41' }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Animated Timeline indicator */}
                  <motion.div 
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-neon"
                    initial={{ scaleY: 0 }}
                    animate={isInView ? { scaleY: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
                    style={{ originY: 0 }}
                  />
                  
                  <div className="flex items-start gap-4 ml-4">
                    <motion.div 
                      className="text-3xl text-accent mt-1"
                      whileHover={{ rotate: 360, scale: 1.3 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      {edu.icon}
                    </motion.div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2">{edu.degree}</h4>
                      <p className="text-accent font-medium mb-1">{edu.institution}</p>
                      <p className="text-gray-400 text-sm">{edu.period}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
