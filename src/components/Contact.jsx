import React from "react";
import { 
  FaPaperPlane, 
  FaPhoneAlt, 
  FaTwitter,
  FaMapMarkerAlt,
  FaInstagram,
  FaGithub
} from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { BsChatDotsFill } from "react-icons/bs";
import { RiSendPlaneFill } from "react-icons/ri";
import "../App.css";

const Contact = () => {
  const contactMethods = [
    {
      icon: <SiGmail className="contact-icon" />,
      text: "patilpriti1930@gmail.com",
      label: "Email",
      color: "#EA4335",
      link: "mailto:patilpriti1930@example.com",
      hoverEffect: "pulse"
    },
    {
      icon: <FaPhoneAlt className="contact-icon" />,
      text: "+91 8788264203",
      label: "Phone",
      color: "#25D366",
      link: "tel:+918788264203",
      hoverEffect: "bounce"
    },
    {
      icon: <FaTwitter className="contact-icon" />,
      text: "Priti Patil",
      label: "Twitter",
      color: "#1DA1F2",
      link: "https://twitter.com/priti3030",
      hoverEffect: "float"
    },
    {
      icon: <FaInstagram className="contact-icon" />,
      text: "Priti Patil",
      label: "Instagram",
      color: "#C13584", // Instagram color
      link: "https://instagram.com/_pritipatil30", // your real Instagram link
      hoverEffect: "rotate"
    },

    {
      icon: <FaGithub className="contact-icon" />,
      text: "Priti Patil",
      label: "GitHub",
      color: "#6e5494",
      link: "https://github.com/patilpa30",
      hoverEffect: "glow"
    },
    {
      icon: <FaMapMarkerAlt className="contact-icon" />,
      text: "Pune, Maharashtra",
      label: "Location",
      color: "#FF6B6B",
      link: "#",
      hoverEffect: "shake"
    }
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-header">
        <h2 className="contact-title">
          <span className="contact-title-main">Get In Touch</span>
          <span className="contact-title-sub">Let's create something amazing together</span>
        </h2>
        
        <div className="contact-divider">
          <span className="divider-line"></span>
          <BsChatDotsFill className="divider-icon" />
          <span className="divider-line"></span>
        </div>
      </div>

      <div className="contact-grid">
        {contactMethods.map((method, index) => (
          <a 
            key={index}
            href={method.link}
            className={`contact-card card-${method.hoverEffect}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ '--card-color': method.color }}
          >
            <div className="card-icon-wrapper">
              <div className="icon-background" style={{ backgroundColor: `${method.color}20` }}>
                {method.icon}
              </div>
              <RiSendPlaneFill className="send-icon" />
            </div>
            
            <div className="card-content">
              <span className="contact-label">{method.label}</span>
              <h3 className="contact-text">{method.text}</h3>
            </div>
            
            <div className="card-hover-effect"></div>
          </a>
        ))}
      </div>

      <div className="contact-cta">
        <p className="cta-text">Prefer to chat directly?</p>
       <button className="cta-button" onClick={() => window.open("https://wa.me/918788264203")}>
        <FaPaperPlane className="cta-icon" />
          Send a Message
        </button>


      </div>
    </section>
  );
};

export default Contact;