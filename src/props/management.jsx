import { Link } from "react-router-dom"
import Vector from "../image/Vector.png";
const ManagementCard = ({ image, name, position, profile }) => {

 return (
    <div className="management">
       <img src={image} alt="images" />
        <p className="name">{name}</p>
        <p className="post">{position}</p>
        <Link to={profile} className="profile">
            <article className="view">
                <p>View Profile</p>
                <img src={Vector} alt="vector" />
            </article>
            
        </Link>
    </div>
 )
}


export default ManagementCard