import React, { useRef, useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa";
import cv from "../assets/cv.pdf";
import "../App.css";

const Header = () => {
  const animatedTextRef = useRef(null);
  const [animate, setAnimate] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFinished(false);
            setAnimate(false);
            void animatedTextRef.current.offsetWidth; // Force reflow
            setAnimate(true);
            setTimeout(() => setFinished(true), 1500);
          } else {
            setFinished(false);
            setAnimate(false);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (animatedTextRef.current) observer.observe(animatedTextRef.current);
    return () => {
      if (animatedTextRef.current) observer.unobserve(animatedTextRef.current);
    };
  }, []);

  return (
    <section className="home" id="home">
      <div className="home__container">
        {/* LEFT CONTENT */}
        <div className="home__data">
          <span className="home__greeting">Hi, I'm</span>
          <h1 className="home__name">Priti Patil</h1>
          <h3 className="home__role">
            <div ref={animatedTextRef} className="typing-wrapper">
              <span className={`animated-text ${animate ? "animate" : ""} ${finished ? "finished" : ""}`}>
                Software Developer
              </span>
            </div>
          </h3>
          <p className="home__description">
            I design and build meaningful digital experiences using clean code,
            modern technologies, and a creative problem-solving mindset.
          </p>
          <a href={cv} download className="home__button">
            <FaDownload /> Download CV
          </a>
        </div>

        {/* IMAGE / BACKGROUND EFFECT */}
        <div className="home__img-wrapper">
          <div className="home__img-bg"></div>
          <div className="home__img"></div>
        </div>
      </div>
    </section>
  );
};

export default Header;
