import React, { useState } from 'react';
import './ProjectCard.css';
import Popup from './Popup';
import { useNavigate } from 'react-router-dom';
import more from '../media/more.png';

function ProjectCard({ image, title, description, website, github, hasMessage = false, message }) {
  const [showPopup, setShowPopup] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handleWebsiteClick = () => {
    if (hasMessage) {
      setShowPopup(true);
    } else {
      window.open(website, '_blank');
    }
  };

  const handleMoreClick = () => {
    const projectName = title.replace(/[\s/]+/g, '-');
    navigate(`/experience/${projectName}`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setShowPopup(false);
  };

  return (
    <div className="project-card-outer-border">
      <div className="project-card-stitch-border">
        <div className="project-card" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
          <h3 className="project-title">{title.toUpperCase()}</h3>
          <button
            className="project-patch-button"
            onClick={handleMoreClick}
          >
            <img src={image} alt={`${title} project`} className="project-image" />
          </button>
          <p className="project-description">{description}</p>
          <div className="project-all-buttons">
            <button className="project-more-button" onClick={handleMoreClick}>
              <img className="more" src={more} width="14" height="14" alt="more icon" />
              &nbsp;read more
            </button>
            <div className="project-buttons">
              <button className="project-button" onClick={handleWebsiteClick}>
                Site
              </button>
              <a href={github} target="_blank" rel="noopener noreferrer">
                <button className="project-button">
                  Code
                </button>
              </a>
            </div>
          </div>
          {showPopup && (
            <Popup
              message={message}
              onClose={() => setShowPopup(false)}
              isVisible={isHovered}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
