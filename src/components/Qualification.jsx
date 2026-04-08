import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../App.css";

const educationData = [
  { 
    year: "2021 - 2025", 
    title: "B.Tech, Computer Engineering",
    subtitle: "(COEP Technological University Pune)" 
  },
  { 
    year: "2019 - 2020", 
    title: "Higher Secondary (12th)",
    subtitle: "(RJCS, Sangli)" 
  },
  { 
    year: "2017 - 2018", 
    title: "Senior Secondary (10th)",
    subtitle: "(SSHT, Sangli)" 
  },
];

const experienceData = [
  { 
    year: "2025 - Present", 
    title: "Software Developer Engineer",
    subtitle: "(Onextel, Pune)" 
  },
];

const Qualification = () => {
  const [activeTab, setActiveTab] = useState(null);
  const [showContent, setShowContent] = useState(false);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setShowContent(true);
  };

  const data =
    activeTab === "education"
      ? educationData
      : activeTab === "experience"
      ? experienceData
      : [];

  return (
    <section className="qualification-section">
      <h2 className="section-title">Qualification</h2>
      <p className="journey-text">
        From abstraction to execution.
      </p>

      {/* Tabs */}
      <div className="tab-buttons">
        <button
          className={`tab-box ${activeTab === "education" ? "active" : ""}`}
          onClick={() => handleTabClick("education")}
        >
          Education
        </button>
        <button
          className={`tab-box ${activeTab === "experience" ? "active" : ""}`}
          onClick={() => handleTabClick("experience")}
        >
          Experience
        </button>
      </div>

      {/* Content (ONLY after click) */}
      <AnimatePresence>
        {showContent && data.length > 0 && (
          <motion.div
            className="timeline-horizontal"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {data.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <span className="timeline-year">{item.year}</span>
                <h4>{item.title}</h4>
                <p className="timeline-subtitle">{item.subtitle}</p>

                {index !== data.length - 1 && (
                  <span className="timeline-line" />
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Qualification;