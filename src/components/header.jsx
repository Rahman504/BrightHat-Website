import { React, useState} from "react";
import logo from "../image/logo.png"
import phone from "../image/phone.png"
import { Link } from 'react-router-dom';
import DynamicDropdown from "../props/dropdown";
import { FiMenu, FiX } from "react-icons/fi";
const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
    const Tutoring = [
        { label: '1-to-1 Tutoring', to: '#' },
        { label: 'Homework Support', to: '#' },
        { label: 'Exam Prep', to: '#' },
        { label: 'Summer School', to: '#' },
        { label: 'Become a Tutor', to: '#' }
    ];
    const Languages = [
        { label: 'Yoruba', to: '#' },
        { label: 'French', to: '#' }
    ];
    const ForSchools = [
            { label: 'SchoolConnect', to: '#' },
            { label: 'Free Resources', to: '#' },
            { label: 'High School Math', to: '#' },
            { label: 'High School Physics', to: '#' },
            { label: 'High School Biology', to: '#' },
            { label: 'High School Chemistry', to: '#' }
    ];
    const About = [
              { label: 'About BrightHAT', to: '/about' },
              { label: 'Testimonials', to: '#' },
              { label: 'Careers', to: '#' },
              { label: 'Contact Us', to: '#' },
              { label: 'FAQs', to: '#' },
    ];
    
    return (
        <section className="header">
            <section>
                <div>
                    <img src={logo} alt="logoimg" />
                </div>
                <div className={`nav-links ${menuOpen ? "active" : ""}`}>
                    <Link to="/" className="link">Home</Link>
                    <DynamicDropdown title="Tutoring" items={Tutoring}/>
                    <DynamicDropdown title="Languages" items={Languages}/>
                    <DynamicDropdown title="For Schools" items={ForSchools}/>
                    <DynamicDropdown title="About" items={About}/>
                    <Link className="phone" style={{display:"flex"}}>
                        <img src={phone} alt="phoneimg" />
                        <span>+234 9158 868 888</span>
                    </Link>
                </div>
                <div className={`login ${menuOpen ? "active" : ""}`}>
                    <Link to="#" className="phone">Login/Sign up</Link>
                </div>  
                <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                </div> 
                {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}></div>}
            </section>


        </section>
    )
}

export default NavBar