import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaPython, FaReact, FaNodeJs } from 'react-icons/fa';
import { SiMongodb, SiFlask, SiScikitlearn, SiExpress, SiTensorflow, SiKeras, SiNextdotjs, SiLeaflet } from 'react-icons/si';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 0,
      title: 'Menstrual Age Prediction using Machine Learning',
      description:
        'Built an ML model to predict the onset age of menstruation using nutrition, lifestyle, and health data. Trained and evaluated Random Forest, SVM, Logistic Regression, Naive Bayes, KNN, and XGBoost; achieved 77% accuracy with Random Forest. Designed a React.js frontend for inputs and API-based predictions; applied preprocessing (imputation, normalization, one-hot encoding, feature selection).',
      image: '/menstrual-age.png',
      technologies: [
        { name: 'Python', icon: <FaPython /> },
        { name: 'scikit-learn', icon: <SiScikitlearn /> },
        { name: 'Flask', icon: <SiFlask /> },
        { name: 'React', icon: <FaReact /> }
      ],
      github: 'https://github.com/biradaramit/Menstrual-Age-Prediction-using-Machine-Learning/tree/main',
      live: 'https://menstrual-age-prediction-using-machine-vv55.onrender.com/',
      featured: true
    },
    {
      id: 1,
      title: 'Full-Stack Blog Application',
      description:
        'Blog platform with user registration, authentication (JWT), and CRUD operations. Developed RESTful APIs for user/blog management with MongoDB and Mongoose, protected routes via middleware, and deployed with a responsive, mobile-friendly UI.',
      image: '/blog-app.png',
      technologies: [
        { name: 'Node.js', icon: <FaNodeJs /> },
        { name: 'Express.js', icon: <SiExpress /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'React', icon: <FaReact /> }
      ],
      github: 'https://github.com/biradaramit/Blog-App',
      live: 'https://blog-app-kohl-rho.vercel.app/',
      featured: true
    },
    {
      id: 2,
      title: 'banana-leaf-disease detection',
      description:
        'AI system that detects diseases in banana leaves from photos using deep learning. Real-time web app for farmers to upload images and get instant diagnosis with treatment recommendations. Trained a CNN on 1,200+ images to classify Cordana, Pestalotiopsis, Sigatoka, and Healthy. End-to-end solution from data collection and model training to deployment with a farmer-friendly drag-and-drop interface.',
      image: '/banana-leaf.png',
      technologies: [
        { name: 'Python', icon: <FaPython /> },
        { name: 'TensorFlow', icon: <SiTensorflow /> },
        { name: 'Keras', icon: <SiKeras /> },
        { name: 'React', icon: <FaReact /> }
      ],
      github: '#',
      live: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Fair-Fare app',
      description:
        'AI Fare Prediction with real-time surge pricing using demand, traffic, and weather. Dual user system with role-based dashboards for riders and drivers. Smart maps with real-time location tracking, route optimization, and distance calculation. Advanced analytics for ride history, trust scores, and performance metrics using interactive charts. Modern stack with Next.js frontend, Python ML backend, MongoDB database, and Leaflet maps.',
      image: '/fair-fare.png',
      technologies: [
        { name: 'Next.js', icon: <SiNextdotjs /> },
        { name: 'Python', icon: <FaPython /> },
        { name: 'MongoDB', icon: <SiMongodb /> },
        { name: 'Leaflet', icon: <SiLeaflet /> }
      ],
      github: 'https://github.com/biradaramit/Fair-Fare-main',
      live: '#',
      featured: true
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="project-img"
                  loading="lazy"
                />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <FaGithub />
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <div key={techIndex} className="tech-item">
                      {tech.icon}
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p>Want to see more of my work?</p>
          <a href="https://github.com/biradaramit" target="_blank" rel="noopener noreferrer" className="btn">
            View All Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
