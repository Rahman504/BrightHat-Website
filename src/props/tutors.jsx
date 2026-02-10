
const TutorsCard = ({ image, name, subject }) => {

 return (
    <div className="tutorcard">
       <img src={image} alt="images" />
        <h2>{name}</h2>
        <p>{subject}</p>
    </div>
 )
}


export default TutorsCard