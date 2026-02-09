import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { 
  FaJava, 
  FaReact, 
  FaNodeJs, 
  FaGithub, 
  FaGitAlt,
  FaDatabase,
  FaUsers,
  FaLightbulb,
  FaComments
} from 'react-icons/fa';
import { 
  SiJavascript, 
  SiHtml5, 
  SiCss3, 
  SiC,
  SiPython
} from 'react-icons/si';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Languages',
      icon: <FaJava className="text-4xl" />,
      skills: [
        { name: 'Java', icon: <FaJava />, color: '#f89820' },
        { name: 'C', icon: <SiC />, color: '#A8B9CC' },
        { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
        { name: 'Python', icon: <SiPython />, color: '#3776AB' },
        { name: 'HTML', icon: <SiHtml5 />, color: '#E34F26' },
        { name: 'CSS', icon: <SiCss3 />, color: '#1572B6' },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: <FaReact className="text-4xl" />,
      skills: [
        { name: 'React.js', icon: <FaReact />, color: '#61DAFB' },
        { name: 'Node.js', icon: <FaNodeJs />, color: '#339933' },
      ],
    },
    {
      title: 'Concepts',
      icon: <FaLightbulb className="text-4xl" />,
      skills: [
        { name: 'Data Structures & Algorithms', icon: <FaDatabase />, color: '#6366f1' },
        { name: 'Object-Oriented Programming', icon: <FaJava />, color: '#6366f1' },
        { name: 'Database Management (DBMS)', icon: <FaDatabase />, color: '#6366f1' },
      ],
    },
    {
      title: 'Tools',
      icon: <FaGithub className="text-4xl" />,
      skills: [
        { name: 'GitHub', icon: <FaGithub />, color: '#181717' },
        { name: 'Git', icon: <FaGitAlt />, color: '#F05032' },
      ],
    },
    {
      title: 'Soft Skills',
      icon: <FaUsers className="text-4xl" />,
      skills: [
        { name: 'Problem Solving', icon: <FaLightbulb />, color: '#00f2ff' },
        { name: 'Teamwork', icon: <FaUsers />, color: '#00f2ff' },
        { name: 'Leadership', icon: <FaUsers />, color: '#00f2ff' },
        { name: 'Communication', icon: <FaComments />, color: '#00f2ff' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.99]
      },
    },
  };

  const cardHoverVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="skills" className="py-20 bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 left-20 w-96 h-96 bg-neon/10 rounded-full blur-3xl"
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
                  '$ Tech...', 
                  500,
                  '$ Technical', 
                ]}
                wrapper="span"
                speed={50}
                cursor={false}
              />{' '}
            </span>
            <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
          <p className="mt-6 text-gray-500 text-lg max-w-2xl mx-auto font-mono">
            <span className="text-accent">// </span>A comprehensive toolkit of technologies
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              variants={itemVariants}
              initial="rest"
              whileHover="hover"
              className="glass p-6 rounded-2xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Animated glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-accent/10 to-neon/10 opacity-0 group-hover:opacity-100 rounded-2xl"
                transition={{ duration: 0.3 }}
              />
              
              <motion.div
                className="absolute inset-0 border-2 border-transparent group-hover:border-accent/50 rounded-2xl"
                transition={{ duration: 0.3 }}
              />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="text-accent"
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="text-xl font-semibold font-mono">{category.title}</h3>
                </div>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ 
                      x: 10, 
                      scale: 1.05,
                      backgroundColor: 'rgba(255, 255, 255, 0.15)'
                    }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer group/skill"
                  >
                    <motion.span
                      whileHover={{ 
                        scale: 1.4, 
                        rotate: 360 
                      }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      style={{ color: skill.color }}
                      className="text-2xl relative"
                    >
                      {skill.icon}
                      <motion.span
                        className="absolute -inset-2 bg-current opacity-0 group-hover/skill:opacity-20 rounded-full blur-md"
                        transition={{ duration: 0.3 }}
                      />
                    </motion.span>
                    <span className="text-gray-300 group-hover/skill:text-accent transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
