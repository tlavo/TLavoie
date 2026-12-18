import ProjectCard from './ProjectCard';
import FamilyOfSlush from '../media/familyofslush.png';
import WeeModel from '../media/weemodel.png';
import KBBQCookingTimer from '../media/kbbqcookingtimer.png';
import CasSet from '../media/casset.png';
import TheLastShow from '../media/thelastshow.png';
import Lotion from '../media/lotion.png';
import Wordle from '../media/wordle-light-close.png';
import AirlineFlight from '../media/airlineflight.png';
import DataStructsAlgos from '../media/datastructsalgos.png';
import WildlifeRescue from '../media/wildliferescue.png';

function Projects() {
  return (
    <div className="comp_item main-content scrollable" id="Description">
      <h1 className="space">Projects</h1>
      {/* <div className="e-list">
        <div className="e-item">
          <div className="e-details">
            <strong>Software Developer - Part-Time</strong><br />
            Mobiltex Data Ltd.
          </div>
          <div className="e-dates">
            September 2025-April 2026<br />
            Calgary, Canada
          </div>
        </div>

        <div className="e-item">
          <div className="e-details">
            <strong>Software Developer - Intern</strong><br />
            Mobiltex Data Ltd.
          </div>
          <div className="e-dates">
            September 2024-August 2025<br />
            Calgary, Canada
          </div>
        </div>

        <div className="e-item">
          <div className="e-details">
            <strong>Women in Engineering Day Event - Volunteer</strong><br />
            Schulich School of Engineering
          </div>
          <div className="e-dates">
            February 23, 2023<br />
            Calgary, Canada
          </div>
        </div>
      </div> */}

      <h2 className="padding">Human Computer Interaction Projects</h2>
      <div className="hci-text">
        <p className="padding">
          Approaching the end of my undergraduate degree, I have begun to consider myself
          a HCI designer (this semester I completed an upper level course for HCI: <i>"HCI II"</i>).
          As the current state of humans' relationship with computers/technology is becoming increasingly
          complex and constant, I want to strive for a world that changes the bridges of this
          relationship to be harmonious with nature, accessible for all, and rich in beautiful
          design. Please explore my HCI projects below!
        </p>
        <p className="">
          <b>Design philosophies:</b>
        </p>
        <div className="about-bullets padding">
          <p>
            &#x2605; Constant work in progress: a finished product is arbitrary, while design is alive and
            ever-changing.
          </p>
          <div className="about-bullets">
            <p>
              &#x2606; e.g. I've been slowly adding to this site since 2023 (it started out
              as a class assignment with plain html and css, but since then I converted it
              to React - when I was applying for internships in 2024).
            </p>
            <div className="about-bullets">
              <p>
                &#x2726; As such, you will see text on this site such as "In progress...",
                while in reality every page should say this!
              </p>
            </div>
            <p>
              &#x2606; This concept very much applies to Software too - a quote from one of my
              professors that will always stay with me is "The only constant in
              Software is change" (Dr. Moussavi).
            </p>
          </div>
          <p>
            &#x2605; Inherently accessible: purposeful design with accessibility in mind helps
            everyone.
          </p>
          <div className="about-bullets">
            <p>
              &#x2606; e.g. Curb cuts and other such ramps were first created for better
              wheelchair access, but have since helped people pushing strollers, carrying
              luggage, riding bikes, etc. (see <a href="https://en.wikipedia.org/wiki/Curb_cut_effect"
                target="_blank" rel="noopener noreferrer">curb cut effect</a>).
            </p>
          </div>
          <p>
            &#x2605; Professional can be colorful: color should never be shyed away from on account
            of being professional.
          </p>
          <div className="about-bullets">
            <p>
              &#x2606; i.e. Design in a professional setting does not only mean greys and dull
              blues, and this world needs more color.
            </p>
          </div>
        </div>
      </div>
      <div className="projects-grid">
        <ProjectCard
          image={FamilyOfSlush}
          title="Family of Slush"
          description={`Rich website experience to depict group dynamics and individual
            personalities with buttons in a creative way - inspired by the game "Papa’s Freezeria"`}
          website="https://zakisalam223.github.io/CPSC581Group6Project1/"
          github="https://github.com/zakisalam223/CPSC581Group6Project1"
        />
        <ProjectCard
          image={WeeModel}
          title="WeeModel"
          description={`3D modeling plug-in proof of concept - share 3D modeling expertise
            between a "game master" & "apprentice" using embodied input/output`}
          website="https://zakisalam223.github.io/CPSC581Group6Project2/"
          github="https://github.com/zakisalam223/CPSC581Group6Project2"
        />
        <ProjectCard
          image={KBBQCookingTimer}
          title="K-BBQ Cooking Timer"
          description={`Augmented K-BBQ table to improve the experience of people eating 
            together - using an Arduino with RGB LEDs, analog joystick, LCD screen, buttons, etc.`}
          website="https://zakisalam223.github.io/CPSC581Group6Project2/"
          github="https://github.com/zakisalam223/CPSC581Project3 "
          hasMessage={true}
          message=<p>Sorry, this is a hardware project; See the&nbsp;
            <a href="https://www.youtube.com/watch?v=VABHzoFOO8U"
              target="_blank" rel="noopener noreferrer">demo video</a> to view</p>
        />
      </div>

      <h2 className="space">Software Projects</h2>
      <div className="projects-grid">
        <ProjectCard
          image={CasSet}
          title="CasSet"
          description="Full-Stack app for users to annotate playlists, capturing 
            intimacy of sharing music with the use of React.js, Spotify API, Flask, and MongoDB"
          github="https://github.com/kdafrose/CasSet"
          hasMessage={true}
          message=<p>Sorry, this site is still in development; See the&nbsp;
            <a href="https://www.youtube.com/watch?v=4GxPFEq-KxA"
              target="_blank" rel="noopener noreferrer">demo video</a> to preview</p>
        />
        <ProjectCard
          image={TheLastShow}
          title="The Last Show"
          description="Full-Stack app with React.js & AWS to generate obituaries using ChatGPT, 
            Amazon Polly to turn it into speech, and Cloudinary to store it"
          website="https://main--thelastshow.netlify.app/"
          github="https://github.com/tlavo/The-Last-Show"
        />
        <ProjectCard
          image={Lotion}
          title="Lotion"
          description="React.js notes app with react-router-dom for Front-End routing, react-quill, 
            and uuid (no Back-End, but localStorage for browser persistence)"
          website="https://tealotion.netlify.app/"
          github="https://github.com/tlavo/assignment-06-lotion-tlavo-personal"
          hasMessage={false}
        />
        <ProjectCard
          image={Wordle}
          title="My Wordle"
          description="'Wordle' game made with HTML, CSS, and JavaScript that provides hints, 
            instructions, and a light & dark mode"
          website="https://tlavo.github.io/Wordle/"
          github="https://github.com/tlavo/Wordle"
        />
        <ProjectCard
          image={AirlineFlight}
          title="Airline Flight Reservation"
          description="Java app using an SQL database, an access control system (data security), and the 
            Strategy pattern for a flexible UI/UX approach"
          github="https://github.com/tlavo/480-Term-Project"
          hasMessage={true}
          message=<p>Sorry, this is a Java project; Download the&nbsp;
            <a href="https://github.com/tlavo/480-Term-Project/blob/main/ensf480-term-project.jar"
              target="_blank" rel="noopener noreferrer">.jar file</a> to view</p>
        />
        <ProjectCard
          image={DataStructsAlgos}
          title="Data Structs/Algos Library"
          description=<p style={{ fontSize: 'medium' }}>Java data structures and algorithms library of the
            types linear, node, and tree; this library can be used publicly (see&nbsp;
            <a href="https://github.com/tlavo/ensf338-final-project/blob/main/ENSF%20338%20Final%20Project.pdf"
              target="_blank" rel="noopener noreferrer">project pdf</a> for details)</p>
          website="https://tlavo.github.io/ensf338-final-project/"
          github="https://github.com/tlavo/ensf338-final-project"
        />
        <ProjectCard
          image={WildlifeRescue}
          title="Wildlife Rescue Scheduler"
          description="OOP Java app to generate a daily schedule for a wildlife rescue center with the use 
            of SQL, and error handling & informative feedback"
          github="https://github.com/tlavo/380-Final-Project"
          hasMessage={true}
          message=<p>Sorry, this is a Java project; Download the&nbsp;
            <a href="https://github.com/tlavo/480-Term-Project/blob/main/ensf480-term-project.jar"
              target="_blank" rel="noopener noreferrer">.jar file</a> to view</p>
        />
      </div>
    </div>
  );
}

export default Projects;
