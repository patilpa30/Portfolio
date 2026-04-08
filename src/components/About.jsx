import React from "react";
import "../App.css";
import photo from "../assets/priti-photo1.jpg";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-header">
      <h2 className="about__title">About Me</h2>
      <div className="about-divider">
        <span className="divider-line"></span>
        <span className="divider-line"></span>
      </div>
      </div>

      <div className="about__container">
        <div className="about__left">
          <img src={photo} alt="Priti" className="about__img" />
        </div>
        <div className="about__right">
          <div className="about-boxes">
            <div className="box">
              <h3>6 Months</h3>
              <p>Experience</p>
            </div>
            <div className="box">
              <h3>10+</h3>
              <p>Projects</p>
            </div>
            <div className="box">
              <h3>24 Hour</h3>
              <p>Support</p>
            </div>
          </div>
          <p className="about__text">
            I'm a Full Stack Developer with a strong background in creating
            modern web solutions. I love combining technology and creativity to
            solve real-world problems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
