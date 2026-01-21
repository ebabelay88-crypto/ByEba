import React from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About"; // Home
import AboutMe from "./components/AboutMe/AboutMe";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import { Element } from "react-scroll";

const App = () => {
  return (
    <div>
      <Navbar />

      <Element name="home">
        <About />
      </Element>

      <Element name="about">
        <AboutMe />
      </Element>

      <Element name="skills">
        <Skills />
      </Element>

      <Element name="projects">
        <Projects />
      </Element>

      <Element name="contact">
        <Contact />
      </Element>
    </div>
  );
};

export default App;
