import React from 'react'
import './about.css'

import ebaabout from '../../assets/ebaabout.png'
import cssabout from '../../assets/cssabout.png'
import htmlabout from '../../assets/htmlabout.png'
import reactabout from '../../assets/reactabout.png'
import jsabout from '../../assets/jsabout.png'

const About = () => {
  return (
    <section className="about">
      <div className="about-dec">
        <h2 className="about-head">
          Hi, I’m Eba Belay <br />
          <span>Frontend Developer</span> <br />
          focused on modern React apps
        </h2>

        <p className="about-para">
          I build responsive and scalable web interfaces using React,
          JavaScript, and modern front-end practices.
        </p>
      </div>

      <div className="about-right">
        <div className="profile-wrapper">
          <div className="color-bg"></div>

          <img className="profile-img" src={ebaabout} alt="profile" />

          <img className="float-img icon-css" src={cssabout} alt="CSS" />
          <img className="float-img icon-js" src={jsabout} alt="JS" />
          <img className="float-img icon-html" src={htmlabout} alt="HTML" />
          <img className="float-img icon-react" src={reactabout} alt="React" />
        </div>
      </div>
    </section>
  )
}

export default About;
