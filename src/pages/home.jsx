import React, { useRef } from 'react';
import { Link } from "react-router-dom"
import Hero from "../image/image 78.png"
import Section2 from "../image/Section 2 Image.png"
import UserSettings from "../image/user-settings.png"
import Innovation from "../image/innovation.png"
import image29 from "../image/image 29.png"
import Rectangle102 from "../image/Rectangle 10 (2).png"
import Rectangle10 from "../image/Rectangle 10.png"
import Rectangle101 from "../image/Rectangle 10 (1).png"
import Rectangle103 from "../image/Rectangle 10 (3).png"
import Back from "../image/Polygon 1.png"
import Forward from "../image/Polygon 2.png"
import ProductCard from "../props/product-card"
import Group from "../image/Group.png"
import LearnersCard from "../props/learners"
import Ellipse19 from "../image/Ellipse 19.png"
import Ellipse191 from "../image/Ellipse 19 (1).png"
import MaskGroup from "../image/Mask group.png"
import TutorsCard from "../props/tutors"
import Group46 from "../image/Group 46.png"
import Group47 from "../image/Group 47.png"
import Group45 from "../image/Group 45.png"
import Group49 from "../image/Group 49.png"
import BetterCard from "../props/better-section"


const Main = () => {
   const scrollRef = useRef(null);

const scroll = (amount) => {
  if (scrollRef.current) {
    scrollRef.current.scrollBy({
      left: amount,
      behavior: "smooth",
    });
  }
};
    return (
        <section className="main">
            <div className="div1">
                <div className="hero-container">
                    <div className="hero-left">
                        <p>WELCOME TO BRIGHTHAT</p>
                        <h1>Borderless, <span className="orange">outcome-focused</span> tutoring at its best</h1>
                        <p>Engage. Enhance. Extend.</p>
                        <Link className="get">Get Started</Link>
                    </div>
                    <div className="hero-right">
                        <img src={Hero} alt="heroimage" />
                    </div>
                </div>  
            </div>
            <div className="div2">
                <div className="first">
                    <div>
                        <img src={Section2} alt="section2image" />
                    </div>
                    <div className="text">
                        <h1>Achieving your desired outcome is easier with us</h1>
                        <p>Our team is made up of seasoned educators and technologists who are passionate about using technology tools to improve learning outcomes for students and language learners alike. With us, you can rest assured that your learning goals will be accomplished.</p>
                        <Link className="it">Experience it</Link>
                    </div>
                </div> 
                <div className="second">
                    <h1>How we are Better</h1>
                    <div>
                        <BetterCard
                            image={UserSettings}
                            title="Personalized Learning"
                            desc="Tell us what you’re looking for, complete our adaptive assessment, and we’ll create an adaptable plan just for you."                    
                        />
                        <BetterCard
                            image={Innovation}
                            title="Innovative Online Learning"
                            desc="Our innovative Live Learning platform revolutionizes the learning experience with video chat, collaborative workspaces, and session recording."                    
                        />
                        <BetterCard
                            image={image29}
                            title="Guaranteed Outcomes"
                            desc="Enjoy peace of mind knowing we stand behind our promises. We guarantee you will be 100% satisfied with your experience and the results achieved."                    
                        />
                    </div>
                </div>
            </div>
            <div className="div3"></div>
            
            <div className="div4">
                <div>
                    <h1>Our Products</h1>
                    <p>Everyday, we take a step towards achieving our vision by helping people fulfill their learning needs from anywhere at anytime. Below are some of the ways by which we make that happen.</p>
                    <div className='wrapper'>
                        <button className="nav-arrow" onClick={() => scroll(-400)}>
                            <img src={Back} alt="scroll left" />
                        </button>
                        <div className="product-list" ref={scrollRef}>
                            <ProductCard
                                image={Rectangle102}
                                title="1-on-1 Tutoring"
                                about="At BrightHAT, our live classes are designed with the needs of our learners in mind. Schedule a free class today to experience learning The BrightHAT way."
                                link="/"
                            />
                            <ProductCard
                                image={Rectangle103}
                                title="SchoolConnect"
                                about="through our SchoolConnect program, BrightHAT partners with public schools to deliver curriculum-based contents to equitably improve outcomes for students."
                                link="/"
                            />
                            <ProductCard
                                image={Rectangle102}
                                title="Languages"
                                about="Join the growing list of individuals who are learning to communicate in at least one other language. Learn to hold a conversation in that second language!"
                                link="/"
                            />
                            <ProductCard
                                image={Rectangle101}
                                title="Test Prep"
                                about="Our platform provides access to a wide range of study resources, including practice exams, study guides, and video lessons. We are your trusted test partner!"
                                link="/"
                            />
                            <ProductCard
                                image={Rectangle101}
                                title="Homework Support"
                                about="We're committed to helping you succeed academically, and we believe that our homework support service can make a real difference in your academic performance."
                                link="/"
                            />
                            <ProductCard
                                image={Rectangle10}
                                title="Summer school"
                                about="Our seasonal summer academic program for K-12 is designed to provide students with a fun and engaging learning experience during the summer months."
                                link="/"
                            />
                        </div>
                        <button className="nav-arrow" onClick={() => scroll(400)}>
                            <img src={Forward} alt="scroll right" />
                        </button>
                    </div>
                </div>  
            </div>
            <div className="div5">
                <div>
                    <h1>What our <span className='blue'>Learners</span> say</h1>
                    <div className='opinion'>
                        <div className='intro'>
                            <LearnersCard 
                                image={Ellipse19}
                                name="Alfred Adebanjo"
                                location="Greater Manchester, United Kingdom"
                            />
                            <LearnersCard 
                                image={MaskGroup}
                                name="Yetunde Adeniyi-Vivour"
                                location="Pennsylvania, United States"
                            />
                            <LearnersCard 
                                image={Ellipse191}
                                name="Ndukka Esther"
                                location="FCT, Abuja, Nigeria"
                            />
                        </div>
                        <div className='review'>
                            <h2>It was a great learning experience</h2>
                            <img src={Group} alt="groupimage" />
                            <p>Lorem ipsum dolor sit amet consectetur. Pellentesque sem in placerat egestas mauris tortor. Sit fermentum non pulvinar in lectus eget tellus sit. Vitae mattis nisi posuere nullam convallis. Nisi in tortor sed turpis morbi sit in. Amet ultricies malesuada nibh suspendisse ultrices id ultrices massa. Semper pulvinar duis nisi dis facilisi cras nunc ultricies. Adipiscing faucibus tristique tincidunt facilisi. Vitae porta risus vitae sit sit mollis dictum. Adipiscing in in elit tristique nec cursus facilisis urna lacus. Interdum tortor metus bibendum consequat in cras. Nulla in erat et condimentum duis urna. Tristique pretium faucibus neque egestas. Tellus vel facilisis nullam sagittis egestas. Feugiat tellus malesuada tempor quis nec orci neque.</p>
                        </div>
                    </div>
                </div>                
            </div>
            <div className="div6">
                <div>
                    <h1>Meet some of our <span className="orange">expert Tutors</span></h1>
                    <div className='tutor'>
                        <TutorsCard
                            image={Group46}
                            name="TIMOTHY"
                            subject="French Tutor"
                        />
                        <TutorsCard
                            image={Group47}
                            name="OPEYEMI"
                            subject="Yoruba Tutor"
                        />
                        <TutorsCard
                            image={Group45}
                            name="COURAGE"
                            subject="Physics Mathematics Tutor"
                        />
                        <TutorsCard
                            image={Group49}
                            name="SHADIAT"
                            subject="Mathematics Tutor"
                        />
                    </div>
                </div> 
            </div>
            
        </section>
        
    )
}

export default Main