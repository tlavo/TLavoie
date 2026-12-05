import ContactForm from './ContactForm';

function About() {
    return (
        <div className="comp_item main-content scrollable" id="Description">
            <h1 className="space">Hi, I'm Teresa.</h1>
            <p className="padding">
                I can almost officially call myself a <i>Software Engineer</i>! I'm currently
                completing my final semester of studies at the University of Calgary,
                after my year long internship with Mobiltex. I also consider myself an artist (e.g.
                pianist) and a creative in many regards, such as in web design, bug pinning,
                fashion styling, pottery painting, etc.
            </p>
            <p className="padding">
                Approaching the end of my undergraduate degree, I have also begun to consider myself
                a human-computer interaction (HCI) designer (this semester I completed an
                upper level course for HCI: <i>"HCI II"</i>). As the current state of humans' relationship
                with computers/technology is becoming increasingly complex and constant, I want to
                strive for a world that changes the bridges of this relationship to be harmonious
                with nature, accessible for all, and rich in beautiful design.
            </p>
            <p className="padding">
                I enjoy full-stack software development, HCI, UI & UX design (user-centered design), responsive design,
                embedded systems, discussions on AI ethics, etc. I'm also interested in effective communication,
                cultural anthropology (specifically within the digital space), and psychology.
            </p>
            <p className="padding">
                <b>A current project:</b> I am in a mentoring program this year called "<a href="https://embeddedinembedded.com/"
                    target="_blank" rel="noopener noreferrer"><i>Embedded in Embedded</i></a>" (EIE) where
                I will finish developing an embedded project of my choice by the end of the spring!
            </p>
            <p className="">
                <b>Design philosophies:</b>
            </p>
            <div className="about-bullets padding">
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
                <p>
                    &#x2605; In progress...
                </p>
            </div>
            <p className="more-padding">
                <b>Things I want to learn more about:</b> data science and machine learning
                (data visualization), cyber security, HCI research, mobile app development, game development,
                augmented reality (AR) and virtual reality (VR), entrepreneurship, fashion styling...
            </p>

            <ContactForm />
        </div>
    );
}

export default About;
