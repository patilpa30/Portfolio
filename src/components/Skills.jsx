import React from "react";
import { motion } from "framer-motion";
import "../App.css";

const skillSections = [
  {
    title: "Frontend Developer",
    skills: [
      { name: "HTML", level: 80 },
      { name: "CSS", level: 75 },
      { name: "JavaScript", level: 70 },
      { name: "Bootstrap", level: 75 },
      { name: "Git", level: 70 },
      { name: "React", level: 70 },
    ],
  },
  {
    title: "Backend Developer",
    skills: [
      { name: "Java", level: 70 },
      { name: "MySQL", level: 65 },
      { name: "Python", level: 60 },
      { name: "SpringBoot", level: 65 },
      { name: "Doris", level: 60 },
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      { name: "Python", level: 65 },
      { name: "TensorFlow", level: 60 },
      { name: "Jupyter Notebook", level: 60 },
      { name: "OpenCV", level: 55 },
      { name: "NLP", level: 50 },
    ],
  },
];

// Staggered container animation
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

// Each skill item animation
const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <h2>Skills</h2>
      
      {skillSections.map((section, idx) => (
        <motion.div 
          key={idx} 
          className="skill-category"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h3>{section.title}</h3>
          <motion.div
            className="skills-list"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >
            {section.skills.map((skill, i) => (
              <motion.div
                key={i}
                className="skill-item"
                variants={itemVariants}
                whileHover={{ scale: 1.08, rotate: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <p>{skill.name}</p>
                <div className="skill-bar">
                  <motion.div
                    className="skill-level"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: false }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.1 }}
                    data-level={`${skill.level}%`}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      ))}
      
      {/* Optional divider line like other sections */}
      <motion.div 
        className="contact-divider"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ delay: 0.5 }}
      >
        <span className="divider-line"></span>
        <span className="divider-line"></span>
      </motion.div>
    </section>
  );
};

export default Skills;