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
                I enjoy full-stack software development, human-computer interaction (HCI), UI & UX design (user-centered
                design), responsive design, embedded systems, computer security & cryptography, discussions on AI ethics,
                etc. I'm also interested in effective communication, cultural anthropology (specifically within the digital
                space), and psychology.
            </p>
            <p className="padding">
                <b>A current project:</b> I am in a mentoring program this year called "<a href="https://embeddedinembedded.com/"
                    target="_blank" rel="noopener noreferrer"><i>Embedded in Embedded</i></a>" (EiE) where
                I will finish developing an embedded project of my choice by the end of the spring!
            </p>
            <p className="more-padding">
                <b>Things I want to learn more about:</b> data science and machine learning
                (data visualization), cyber security, HCI research, mobile app development, game development,
                augmented reality (AR) and virtual reality (VR), entrepreneurship, fashion styling...
            </p>

            <div className="contact-form-container">
                <ContactForm />
            </div>
        </div>
    );
}

export default About;
