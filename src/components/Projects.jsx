import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaPython, FaBrain } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiSupabase, SiVite, SiScikitlearn, SiPandas } from 'react-icons/si';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    {
      title: 'SmartEscalateAI',
      description: 'An intelligent AI-powered support and escalation system for seamless customer support and ticket management. Features an AI chatbot powered by Groq LLaMA or Google Gemini, smart ticket management, real-time database with Supabase, and comprehensive analytics dashboard.',
      image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80',
      github: 'https://github.com/trivikram17/-SmartEscalateAI',
      tech: [
        { name: 'React', icon: <FaReact />, color: '#61DAFB' },
        { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
        { name: 'Tailwind', icon: <SiTailwindcss />, color: '#06B6D4' },
        { name: 'Vite', icon: <SiVite />, color: '#646CFF' },
        { name: 'Supabase', icon: <SiSupabase />, color: '#3ECF8E' },
        { name: 'AI/ML', icon: <FaBrain />, color: '#F55036' },
      ],
      features: [
        'AI-Powered Chatbot with LLaMA/Gemini',
        'Smart Ticket Management System',
        'Real-time Database & Authentication',
        'Analytics Dashboard with Insights',
        'Dark/Light Mode Support',
        'Responsive Mobile-First Design'
      ],
      impact: 'Enterprise-grade support platform with AI capabilities for seamless customer service'
    },
    {
      title: 'Fake News Detection using NLP',
      description: 'A machine learning project leveraging Natural Language Processing techniques to identify and classify fake news articles. Uses advanced NLP algorithms and text classification models to analyze news content and determine authenticity.',
      image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
      github: 'https://github.com/PNihalReddy/Fake-News-Detection-using-Natural-Language-Processing',
      tech: [
        { name: 'Python', icon: <FaPython />, color: '#3776AB' },
        { name: 'Scikit-learn', icon: <SiScikitlearn />, color: '#F7931E' },
        { name: 'Pandas', icon: <SiPandas />, color: '#150458' },
      ],
      features: [
        'NLP-based Text Classification',
        'Machine Learning Model Training',
        'Fake News Detection Algorithm',
        'Data Preprocessing Pipeline',
        'Model Accuracy Evaluation',
        'Real-world Dataset Analysis'
      ],
      impact: 'Helps combat misinformation by accurately identifying fake news using AI'
    },
    {
      title: 'AI Music Recommender',
      description: 'An intelligent music recommendation system powered by machine learning algorithms. Analyzes user preferences, listening patterns, and song features to provide personalized music recommendations.',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80',
      github: 'https://github.com/trivikram17/MusicRecommendation',
      tech: [
        { name: 'Python', icon: <FaPython />, color: '#3776AB' },
        { name: 'Scikit-learn', icon: <SiScikitlearn />, color: '#F7931E' },
        { name: 'Pandas', icon: <SiPandas />, color: '#150458' },
      ],
      features: [
        'Personalized Music Recommendations',
        'Collaborative Filtering Algorithm',
        'User Preference Analysis',
        'Song Feature Extraction',
        'Recommendation Engine',
        'Data Visualization Dashboard'
      ],
      impact: 'Enhances music discovery experience through intelligent AI-driven recommendations'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      },
    },
  };

  return (
    <section id="projects" className="py-20 bg-secondary relative overflow-hidden">
      {/* Animated Background decoration */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 left-0 w-96 h-96 bg-neon/5 rounded-full blur-3xl" 
      />
      <motion.div 
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
          x: [0, -50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" 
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
                  '$ lsz...', 
                  500,
                  '$ ls', 
                ]}
                wrapper="span"
                speed={50}
                cursor={false}
              />{' '}
            </span>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
          <p className="mt-6 text-gray-500 text-lg max-w-2xl mx-auto font-mono">
            <span className="text-accent">// </span>Real-world applications showcasing innovation
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{
                scale: 1.02,
                boxShadow: '0 0 40px rgba(0, 255, 65, 0.3)'
              }}
              className="glass rounded-2xl overflow-hidden transition-all duration-500 group"
            >
              <div className={`grid md:grid-cols-2 gap-8 p-8 ${index % 2 === 1 ? 'md:grid-flow-dense' : ''}`}>
                {/* Project Image */}
                <motion.div
                  className={`relative overflow-hidden rounded-xl ${index % 2 === 1 ? 'md:col-start-2' : ''}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover rounded-xl"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-gradient-to-t from-accent/60 via-accent/20 to-transparent rounded-xl flex items-center justify-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: 0 }}
                      animate={{ 
                        scale: hoveredIndex === index ? 1 : 0,
                        rotate: hoveredIndex === index ? 360 : 0
                      }}
                      transition={{ duration: 0.5, ease: "backOut" }}
                      className="text-6xl text-white"
                    >
                      ✨
                    </motion.div>
                  </motion.div>
                </motion.div>

                {/* Project Details */}
                <div className={`space-y-4 ${index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''}`}>
                  <motion.h3 
                    className="text-2xl md:text-3xl font-bold group-hover:text-accent transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                  >
                    {project.title}
                  </motion.h3>

                  <p className="text-gray-400 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-accent uppercase tracking-wider">
                      Key Features
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                          className="flex items-center gap-2 text-sm text-gray-300"
                        >
                          <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                          {feature}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-neon uppercase tracking-wider">
                      Impact
                    </h4>
                    <p className="text-gray-400 text-sm italic">
                      {project.impact}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-300 mb-3">Tech Stack</h4>
                    <div className="flex flex-wrap gap-3">
                      {project.tech.map((tech, techIndex) => (
                        <motion.div
                          key={techIndex}
                          whileHover={{ scale: 1.1, y: -5 }}
                          className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-lg border border-white/10 hover:border-accent/50 transition-all"
                        >
                          <span style={{ color: tech.color }} className="text-xl">
                            {tech.icon}
                          </span>
                          <span className="text-sm text-gray-300">{tech.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ 
                        scale: 1.08,
                        boxShadow: '0 0 25px rgba(0, 255, 65, 0.5)'
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accentLight rounded-lg text-white font-semibold transition-all relative overflow-hidden group/btn"
                    >
                      <motion.span
                        className="relative z-10 flex items-center gap-2"
                        whileHover={{ x: -5 }}
                      >
                        <motion.span
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <FaGithub />
                        </motion.span>
                        View Code
                      </motion.span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-accent to-neon"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
