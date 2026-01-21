import React from 'react'
import './Projects.css'
import projects from './project'

const Projects = () => {
  return (
    <div className='project'>
      <div className="file-project">
        <h2>My projects</h2>
        <div className="project-list">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
         <img src={project.image} className='project-image' alt={project.title} />
                <h3>{project.title}</h3>   
                 <p className='disc'>  <strong>description</strong>{project.description}</p>
                <p><strong>Technologies:</strong> {project.technologies.join(", ")}</p>
                <p><strong>Role:</strong> {project.role}</p>
                <p><strong>Year:</strong> {project.year}</p>
                
                {/* Fixed the conditional rendering logic below */}
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                  </a>
                )} 
              
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects