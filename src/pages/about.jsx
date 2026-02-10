import Image69 from "../image/image 69.png";
import BetterCard from "../props/better-section";
import Mission from "../image/mission.png";
import Binoculars from "../image/binoculars.png";
import People from "../image/people.png";
import StoryBook from "../image/story-book.png";
import Way from "../image/way.png";
import Group44 from "../image/Group 44.png";
import { Link } from "react-router-dom";
import ManagementCard from "../props/management";
import Group19 from "../image/Group 19.png";
import Group191 from "../image/Group 19 (1).png";
import Group192 from "../image/Group 19 (2).png";
import Rectangle30 from "../image/Rectangle 30.png";
const About = () => {
    const bulletStyle = {
        fontSize: "60px",
         color: "#EC7425",
        lineHeight: "1",}
    const textStyle = {
        fontSize: "19.2px",
        fontFamily: "Raleway, sans-serif",
        fontWeight: 400,
        color: "#131313",
        verticalAlign: "middle",
        display: "inline-block",
        marginLeft: "20px",
    }


    return (
        <section className="about">
            <div>
                <div className="aboutdiv1">
                    <img src={Image69} alt="imgage69" />
                </div>
                <div className="second aboutdiv2">
                        <h1>About BrightHAT</h1>
                        <div>
                            <BetterCard
                                image={Mission}
                                title="Our Mission"
                                desc="We are on a mission to help people fulfill their learning needs from anywhere at anytime."                    
                            />
                            <BetterCard
                                image={Binoculars}
                                title="Our Vision"
                                desc="Our vision is to be globally recognized as an enabler of borderless outcome-focused learning."                    
                            />
                            <BetterCard
                                image={People}
                                title="Our People"
                                desc="Our team is made up of seasoned educators and technologists who are passionate about using technology to imorove learning outcomes for students and other types of learners"                    
                            />
                            <BetterCard
                                image={StoryBook}
                                title="Our Story"
                                desc="The BrightHAT idea was conceived during a conversation between the founders. At the time, they were looking to keep their kids engaged during the COVID-19 pandemic. 
                                That conversation soon turned into brainstorming and mind mapping sessions, and withing a few months, BrightHAT was born"                    
                            />
                        </div>
                </div>   
            </div>
            <div className="way">
                <div>
                    <h1>The BrightHAT™ Way</h1>
                    <p>BrightHAT’s way of teaching is inspired by Liz Kolb’s Triple E Framework, which is designed to foster engagement in learning goals, enhancement of learning goals, and extension of learning goals.</p>
                    <p>Our instructional strategies are technology driven to ensure that authentic engagement is occurring, while lessons are developed to help students stay focused as the instruction progresses. We use technology to support active learning, differentiation, personalization, higher-level thinking, and real-world connections in ways that traditional tools could not.</p>
                    <img src={Way} alt="The BrightHAT™ Way" />
                </div>
            </div>
            <div className="video">
                <div>
                    <div>
                        <img src={Group44} alt="video" />
                        <article>
                            <Link className="watch">Watch Testimonial</Link>
                            <Link className="receive">Recieve a Session</Link>
                        </article>
                    </div>
                    <div>
                        <h1>We create learning and teaching opportunities</h1>
                        <p>We help people get better. We know that:</p>
                        <ul>
                            <li style={bulletStyle}><span style={textStyle}>There are students who need (or want) to improve their performance</span></li>
                            <li style={bulletStyle}><span style={textStyle}>There are tutors and experts who love to help people improve</span></li>
                            <li style={bulletStyle}><span style={textStyle}>People always have specific knowledge and skills gap to fill</span></li>
                            <li style={bulletStyle}><span style={textStyle}>Our platform can help people reach their full potential</span></li>
                        </ul>
                        <p className="mission">So, we’re on a MISSION to help people fulfill their learning needs from anywhere at anytime.<br/> Learn about our K-12 intervention</p>
                    </div>
                </div>
            </div>
            <div className="leadership">
                <div>
                    <h1>Our Leadership</h1>
                    <p>We’re transforming the knowledge and skills transfer landscape by connecting learners to the very best instructors anywhere, anytime. Meet team members who provide thought leadership and strategic direction for BrightHAT.</p>
                    <h2>Our Management Team</h2>
                    <div>
                        <ManagementCard
                            image={Group19}
                            name="ADEWALE ADEYEMO"
                            position="Cofounder"
                            profile="#"
                        />
                        <ManagementCard
                            image={Group191}
                            name="MOBOLAJI MOYO"
                            position="Cofounder"
                            profile="#"
                        />
                        <ManagementCard
                            image={Group192}
                            name="TEMITOPE AJAGBE"
                            position="Head of Technology"
                            profile="#"
                        />
                        <ManagementCard
                            image={Rectangle30}
                            name="OLUWAKEMI M. ADEWOYE"
                            position="Director"
                            profile="#"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;