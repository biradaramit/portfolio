import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, FaNodeJs, FaPython, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaJava, FaBrain, FaRobot, FaEye
} from 'react-icons/fa';
import { 
  SiMongodb, SiMysql, SiBootstrap, SiC, SiCplusplus, SiExpress, SiFlask, SiJsonwebtokens, SiTensorflow, SiKeras
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', icon: <FaJava />, level: 85 },
        { name: 'Python', icon: <FaPython />, level: 85 },
        { name: 'C++', icon: <SiCplusplus />, level: 80 },
        { name: 'C', icon: <SiC />, level: 75 },
        { name: 'JavaScript', icon: <FaJs />, level: 85 }
      ]
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'HTML5', icon: <FaHtml5 />, level: 90 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 85 },
        { name: 'Bootstrap', icon: <SiBootstrap />, level: 85 },
        { name: 'React.js', icon: <FaReact />, level: 85 }
      ]
    },
    {
      title: 'Backend & APIs',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 85 },
        { name: 'Express.js', icon: <SiExpress />, level: 80 },
        { name: 'Flask', icon: <SiFlask />, level: 75 },
        { name: 'JWT', icon: <SiJsonwebtokens />, level: 75 },
        { name: 'RESTful APIs', icon: <FaRobot />, level: 80 }
      ]
    },
    {
      title: 'Databases & Tools',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, level: 85 },
        { name: 'MySQL', icon: <SiMysql />, level: 80 },
        { name: 'Mongoose ODM', icon: <SiMongodb />, level: 80 },
        { name: 'Git', icon: <FaGitAlt />, level: 85 }
      ]
    },
    {
      title: 'Machine Learning & AI',
      skills: [
        { name: 'TensorFlow', icon: <SiTensorflow />, level: 75 },
        { name: 'Keras', icon: <SiKeras />, level: 75 },
        { name: 'CNN', icon: <FaBrain />, level: 80 },
        { name: 'Deep Learning', icon: <FaBrain />, level: 80 },
        { name: 'Computer Vision', icon: <FaEye />, level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Skills & Technologies
        </motion.h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div 
              key={category.title}
              className="skill-category"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
            >
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div 
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                    viewport={{ once: true }}
                  >
                    <div className="skill-info">
                      <div className="skill-icon">
                        {skill.icon}
                      </div>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
