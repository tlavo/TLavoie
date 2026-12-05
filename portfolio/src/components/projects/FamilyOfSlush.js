import { useNavigate } from 'react-router-dom';
import './projects.css';
import familyofslush from '../../media/familyofslush.png';
import buttonresearch1 from '../../media/buttonresearch1.jpg';
import buttonresearch2 from '../../media/buttonresearch2.jpg';
import buttonsketches from '../../media/buttonsketches.jpg';
import button1 from '../../media/DragonFruitBefore.png';
import button2 from '../../media/DragonFruitAfter.png';
import button3 from '../../media/DragonFruitAfterOffset.png';
import pagelayout from '../../media/PageLayoutFamilyofSlush.png';
import receipt1 from '../../media/receiptdraw.png';
import receipt2 from '../../media/receiptsite.png';
import error1 from '../../media/error1.png'
import error2 from '../../media/error2.png'
import error3 from '../../media/error3.png'

function FamilyOfSlush() {
    const navigate = useNavigate();

    return (
        <div className="comp_item main-content scrollable" id="Description">
            <button className="back-button" onClick={() => navigate('/experience')}>Back</button>
            <h1 className="space">Family of Slush</h1>
            <p className="padding">Family of Slush is a rich website experience to depict my <i>"HCI II"</i>
                group's similarities, differences, and dynamics through buttons in a novel and creative way.
                Feel free to visit the <a href="https://zakisalam223.github.io/CPSC581Group6Project1/"
                    target="_blank" rel="noopener noreferrer">deployed website</a>!
            </p>

            <div className="center-container">
                <img className="site-picture" src={familyofslush} alt="Family of Slush" />
            </div>
            <h4 style={{ textAlign: 'center' }}>
                Image of "Family of Slush" main page after filling cup with slush!
            </h4>

            <h2 className="space">Project Purpose and Goal</h2>
            <p className="project-descs padding">
                Family of Slush has many inspirations such as "Google Gravity" (weighted, interactive search page),
                but the closest inspiration my team was inspired by is the game "<a href="https://fliplinestudios.fandom.com/wiki/Papa's_Freezeria"
                    target="_blank" rel="noopener noreferrer">Papa’s Freezeria</a>". The context of the
                buttons on this website is a way to select slushy machine flavours at a local
                convenience-like store called “Family of Slush”.
            </p>
            <p className="project-descs">
                The project's main criteria were:
            </p>
            <div className="project-descs-bullets">
                <p>
                    &#x2605; Strong ability to evoke the individual's personalities/likenesses,
                    and team dynamics in a creative and insightful way
                </p>
                <p>
                    &#x2605; Reliable level of execution and clear user design on how to run
                    the application
                </p>
                <p>
                    &#x2605; High attention to detail, and aspects of sensory (visual/auditory/etc.)
                    design considered to support the overall concept of the application
                </p>
            </div>

            <h2 className="space">Team Design and Ideations</h2>
            <p className="project-descs padding">
                To arrive at our final design, we first started with our initial brainstorming and ideation
                session. We came up with a few different designs, for example, a more abstract button
                layout (focusing on the functionality of the buttons), and then moved on to more thematic
                approaches (e.g., a tree/fruit themed layout). Our initial idea of fruits being the main
                focus of our website came from the initial idea of the concept of our website as a “family
                tree”. A tree could show our connections, and logically, our buttons would each be some
                type of fruit that represents us. From there, we took a <a href="https://girlstyle.com/sg/article/152340/fruitcard-odyssey-personality-test"
                    target="_blank" rel="noopener noreferrer">fruit personality test</a> that we
                found online. Through iteration of ideas, this eventually led us to the idea of creating
                a slushy machine, with each group member’s personality being attributed to a specific fruit
                flavour. The slushy idea seemed more developed to match the requirements of the project.
            </p>
            <p className="project-descs padding">
                After our broader ideation phase, we decided to fine-tune our slushy concept. We went
                through several iterations of how the buttons would be laid out (along with where the
                cup would be), how we would reset the slushy flavours in the cup, and how we would have
                the flavours output from the machine. We started with pencil and paper sketches, created
                a prototype as a proof of concept, then finally moved on to more sophisticated Figma
                depictions before committing to code.
            </p>
            <p className="project-descs">
                We had 3 main ideations, with different focus for each:
            </p>
            <div className="project-descs-bullets">
                <p>
                    &#x274B; Ideation One: Frame and Understand
                </p>
                <p>
                    &#x274B; Ideation Two: Diverge and Converge
                </p>
                <p>
                    &#x274B; Ideation Three: Converge
                </p>
                <div className="project-descs-bullets">
                    <p>
                        &#x274B; Here we did individual ideations! For me, most of this can be found below
                        in "MY BUTTON" section of "Individual Contributions".
                    </p>
                </div>
            </div>

            <h2 className="space">Individual Contributions</h2>
            <p className="project-descs padding">
                <b>MY BUTTON:</b> The images below have my research/sketches that led up to my final design.
                I first decided on the magenta colored (on the outer skin) version of a dragon fruit, as
                there are different variations (such as yellow). This is one of my favourite colors, but
                also represents me well. Some color psychology of magenta include aspects of harmony,
                emotional balance, transformation, uplifting, cheerfulness, and creativity. In general, I
                try to focus on balance in my everyday life, so I thought it was very fitting that green
                (also on the outer skin) is a color that balances out magenta.
            </p>
            <div className="dragon-fruit-research center-container">
                <img className="research-1" src={buttonresearch1} alt="dragon fruit button research 1" />
                <img className="research-2  " src={buttonresearch2} alt="dragon fruit button research 2" />
            </div>
            <div className="padding">
                <h4 style={{ textAlign: 'center' }}>
                    Images of my dragon fruit button research
                </h4>
            </div>
            <div className="center-container">
                <img className="dragon-fruit-sketches-img" src={buttonsketches} alt="dragon fruit button sketches" />
            </div>
            <div className="padding">
                <h4 style={{ textAlign: 'center' }}>
                    Image of my dragon fruit button sketches
                </h4>
            </div>

            <p className="project-descs">
                Some sensory/personal aspects of my button design:
            </p>
            <div className="project-descs-bullets padding">
                <p>
                    &#x2605; Dragon Fruit Taste: The white fleshed dragon fruit (compared to other variants of it)
                    is considered light and refreshing, which emulates my personality trait of being kind, but not
                    always nice, or too sweet in other words.
                </p>
                <p>
                    &#x2605; Dragon Fruit Open Face: I decided on an open faced fruit to depict my overly
                    trusting nature.
                </p>
                <p>
                    &#x2605; Dragon Fruit Seeds: There are many seeds in a dragon fruit which physically
                    are representative of the moles on my face. On the right of the dragon fruit there is
                    a more prominent seed which is mapped to the most prominent mole on my face. The seeds
                    also represent my tendency to overthink.
                </p>
                <p>
                    &#x2605; Dragon Fruit Skin: The exterior of the dragon fruit is quite spikey, which
                    emulates my “kiki” type of personality, but also my disconnection from others (spikes
                    that often keep others away). “Kiki” is referring to the bouba–kiki effect, which is
                    a mental association with words and shapes which are (simply) more soft/sharp,
                    feminine/masculine, etc.
                </p>
                <p>
                    &#x2605; Dragon Fruit Tree Leaves: These come from the fruit’s tree which represents
                    the importance I have for my family, and the roots I came from. In the background of
                    my button there are a few of these leaves.
                </p>
            </div>
            <p className="project-descs padding">
                Below are the 3 frames of my button designs (designed in Photopea which was a new technical
                experience for me &#x263A;).
                The first frame is the default frame when you have not interacted with my button at all,
                which signifies my introverted self that is a bit nervous upon first interaction. The second
                frame is the frame that happens after the user hovers over my button, to signify that I am
                generally a cheerful person. The third frame is when you click on my button - the animation
                flips between the second and third frames, to show a fun animation to indicate my
                personality/individuality!
            </p>
            <div className="dragon-fruit-frames center-container">
                <img src={button1} alt="dragon fruit button frame 1" />
                <img src={button2} alt="dragon fruit button frame 2" />
                <img src={button3} alt="dragon fruit button frame 3" />
            </div>
            <div className="padding">
                <h4 style={{ textAlign: 'center' }}>
                    Images of my dragon fruit button frames
                </h4>
            </div>

            <p className="project-descs padding">
                <b>PAGE LAYOUT:</b> Early into the project's development phase I structured out the main
                HTML page of the website (separated into main sections, divs, etc.) to allow for easier
                development with my team members, as well as to emphasize code organization. I added some
                general logic and functionality of the site (such as clicking the 4 main buttons, and pulling
                the lever). I also added some finished image elements such as the slushy cup, and the
                slushy receipt. Early structure/foundation and attention to detail is something I always strive for,
                so I was happy to take on this task!
            </p>
            <p className="project-descs padding">
                Below is how the page layout looked after my initial implementation and structuring:
            </p>
            <div className="center-container">
                <img className="site-picture" src={pagelayout} alt="page layout" />
            </div>
            <div className="padding">
                <h4 style={{ textAlign: 'center' }}>
                    Image of my initial page layout design
                </h4>
            </div>

            <p className="project-descs padding">
                <b>RECEIPT DRAWING/UI:</b> Since the website is an experience of a convenience-like store,
                the user is expected to have a receipt, which was decided on in ideation with my team members.
                I took on this design task, and followed the decided upon drawn style of website components.
                I ended up drawing the receipt in Microsoft Paint, while referencing the look of receipts online.
                As I remember in my previous HCI course (<i>"HCI I"</i>) where there was a focus on user centered design,
                a part of that was the 10 usability heuristics (Nielsen Norman Group). Making this screen very similar
                to how a real receipt looks followed the heuristic of "Match Between the System and the Real World".
            </p>
            <p className="project-descs padding">
                After I finished drawing and designing the receipt, I also inputted this into the website (HTML,
                CSS, and JavaScript), and added some more text on top conditionally shown based on the users
                actions to make the whole UI clean, complete, and cohesive with the overall design.
            </p>
            <div className="receipt-image-container center-container">
                <img className="" src={receipt1} alt="receipt drawing" />
                <img className="" src={receipt2} alt="receipt UI" />
            </div>
            <div className="padding">
                <h4 style={{ textAlign: 'center' }}>
                    Images of my receipt designs
                </h4>
            </div>

            <p className="project-descs padding">
                <b>SLUSH DESCRIPTIONS & ERROR HANDLING:</b> I wanted the website itself to have a distinct
                personality and feel to it just how all group dynamics have - a bit silly, maybe a bit sassy,
                but straight to the point! I emulated this in the way I wrote the slushy receipt descriptions
                (an example can be seen in the receipt image above), as well as the error handling pop-ups.
            </p>
            <p className="project-descs padding">
                Below are some examples of some different error cases and messages that I added:
            </p>
            <div className="error-examples-contianer center-container">
                <img src={error1} alt="error example 1" />
                <img src={error2} alt="error example 2" />
                <img src={error3} alt="error example 3" />
            </div>
            <div className="padding">
                <h4 style={{ textAlign: 'center' }}>
                    Images of my error handling in action
                </h4>
            </div>

            <p className="project-descs padding">
                <b>BUTTON SELECTION BORDER:</b> Late into the project, I realized that it is not always obvious
                that a user has a certain button selected (based on the specific button's animations, design,
                etc.), so I added a slight selection border arounded the button that is currently selected to
                make it obvious that the button is selected. Also to do with the 10 usability heuristics (mentioned
                in section "RECEIPT DRAWING/UI"), this fell in line with the heuristic of "Visibility
                of System Status".
            </p>

            <h2 className="space">Problems and Thought Process</h2>
            <p className="project-descs padding">
                In progress...
            </p>
        </div >
    );
}

export default FamilyOfSlush;
