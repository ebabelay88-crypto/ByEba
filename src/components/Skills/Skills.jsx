import React from 'react'
import './Skills.css'
import skillData from "./skillData.js"
import ebaabout from '../../assets/ebaabout.png'

const Skills = () => {
  return (
    <div className="skill-file">
      <h3>skills</h3>
    <div className="skills-wrapper">

      {/* LEFT SIDE - SKILLS */}
      <div className="skill">
        {skillData.map((item, index) => (
          <div className="skill-card" key={index}>
            <div
              className="circle"
              style={{ "--percent": item.percent }}
            >
              <span>{item.percent}%</span>
            </div>

            <div className="skill-dec">
              <h2>{item.name}</h2>
              <p>{item.dec}</p>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE - IMAGE */}
      <div className="use-bg">
        <div className="bg-color"></div>
        <div className="use-img">
        <img src={ebaabout} alt="Skills Illustration" />
      </div>

      </div>
      

    </div>
    </div>
  )
}

export default Skills
