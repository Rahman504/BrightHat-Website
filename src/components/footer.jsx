import { React} from "react";
import footerLogo from "../image/Group 5.png"
import FooterLinks from "../props/footer_links";
import Go from "../image/Essential icon.png"


const Footer = () => {
    const Company = [
        { label: 'Tutoring Jobs', to: '#' },
        { label: 'Our Team', to: '#' },
        { label: 'Careers', to: '#' },
        { label: 'Scholarships', to: '#' },
        { label: 'FAQs', to: '#' }
    ];
    const Products = [
        { label: 'SchoolConnect', to: '#' },
        { label: 'Homework Support', to: '#' },
        { label: '1-on-1 Tutoring', to: '#' },
        { label: 'Exam Prep', to: '#' },
        { label: 'Summer school', to: '#' }
    ];
    const Subjects = [
            { label: 'Maths', to: '#' },
            { label: 'Chemistry', to: '#' },
            { label: 'Biology', to: '#' },
            { label: 'Physics', to: '#' }
    ];
    const Languages = [
              { label: 'French', to: '/about' },
              { label: 'Yoruba', to: '#' }
    ];
    const Legal = [
            { label: 'Privasy', to: '#' },
            { label: 'Term of Use', to: '#' },
            { label: 'Employee', to: '#' }
    ];

    return (
       <section className="footer">
            <h1>Subscribe to our Monthly Newsletters</h1>
            <div className="subscribe-container">
                <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="subscribe-input" 
                />
                <button className="subscribe-button">
                    Subscribe now
                    <img src={Go} alt="goimage" style={{marginLeft: "10px"}}/>
                </button>
            </div>
            <div>
                <div>
                    <img src={footerLogo} alt="footerlogo" />
                </div>
                <div>
                        <FooterLinks title="Company" items={Company}/>
                        <FooterLinks title="Products" items={Products}/>
                        <FooterLinks title="Subjects" items={Subjects}/>
                        <FooterLinks title="Languages" items={Languages}/>
                        <FooterLinks title="Legal" items={Legal}/>
                </div>
            </div>
       </section>
    )
}

export default Footer