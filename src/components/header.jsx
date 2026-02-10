import { React, useState} from "react";
import logo from "../image/logo.png"
import phone from "../image/phone.png"
import { Link } from 'react-router-dom';
import DynamicDropdown from "../props/dropdown";
import { FiMenu, FiX } from "react-icons/fi";
const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
    const Tutoring = [
        { label: '1-to-1 Tutoring', href: '#' },
        { label: 'Homework Support', href: '#' },
        { label: 'Exam Prep', href: '#' },
        { label: 'Summer School', href: '#' },
        { label: 'Become a Tutor', href: '#' }
    ];
    const Languages = [
        { label: 'Yoruba', href: '#' },
        { label: 'French', href: '#' }
    ];
    const ForSchools = [
            { label: 'SchoolConnect', href: '#' },
            { label: 'Free Resources', href: '#' },
            { label: 'High School Math', href: '#' },
            { label: 'High School Physics', href: '#' },
            { label: 'High School Biology', href: '#' },
            { label: 'High School Chemistry', href: '#' }
    ];
    const About = [
              { label: 'About BrightHAT', href: '/about' },
              { label: 'Testimonials', href: '#' },
              { label: 'Careers', href: '#' },
              { label: 'Contact Us', href: '#' },
              { label: 'FAQs', href: '#' },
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