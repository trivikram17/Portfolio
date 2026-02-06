import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGraduationCap, FaCode, FaLightbulb } from 'react-icons/fa';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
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
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon/5 rounded-full blur-3xl" />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-mono mb-4">
            <span className="text-accent">// </span>About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <div className="text-4xl text-accent">
                  <FaCode />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3 font-mono">Professional Summary</h3>
                  <p className="text-gray-500 leading-relaxed">
                    A passionate software developer with expertise in building web applications 
                    and exploring cutting-edge AI/ML technologies. Committed to writing clean, 
                    efficient code and solving complex problems with innovative solutions.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass p-8 rounded-2xl hover:border-accent transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="text-4xl text-neon">
                  <FaLightbulb />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3">What I Do</h3>
                  <p className="text-gray-400 leading-relaxed">
                    I specialize in full-stack development using modern frameworks like React.js 
                    and Node.js, while also diving deep into AI/ML applications. My focus is on 
                    creating user-centric applications that make a real-world impact.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-semibold mb-8 text-center md:text-left">
              Education <span className="gradient-text">Timeline</span>
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="glass p-6 rounded-xl relative overflow-hidden group"
                >
                  {/* Animated border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent rounded-xl transition-all duration-300" />
                  
                  {/* Timeline indicator */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-neon" />
                  
                  <div className="flex items-start gap-4 ml-4">
                    <div className="text-3xl text-accent mt-1">
                      {edu.icon}
                    </div>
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
