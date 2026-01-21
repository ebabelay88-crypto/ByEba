import React from "react";
import "./AboutMe.css";
import { funFacts, whatDo } from "./whatDo.js";

const AboutMe = () => {
  return (
    <section className="about-me">
      {/* TOP */}
      <div className="about-me-data">
        <h3>ABOUT ME</h3>
        <h2>
          I’m <span>Eba Belay</span>, Frontend Developer
        </h2>
        <p>
          I am a passionate Frontend Developer with over 1 year of practical
          experience building responsive and modern web applications using
          React. I focus on creating clean, user-friendly interfaces and
          translating designs into high-performance web experiences.
        </p>
      </div>

      {/* CONTENT */}
      <div className="about-both">
        {/* WHAT I DO */}
        <div className="about-exp">
          <h2 className="section-title">What I Do?</h2>

          {whatDo.map((item) => (
            <div className="about-skill" key={item.id}>
              <div className="skill-img">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="skill-content">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FUN FACTS */}
        <div className="fun-facts">
          <h2 className="section-title">Fun Facts</h2>

          <div className="facts-grid">
            {funFacts.map((fact) => (
              <div className="fact-circle" key={fact.id}>
                <h2>{fact.value}</h2>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
