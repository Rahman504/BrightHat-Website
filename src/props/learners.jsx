
const LearnersCard = ({ image, name, location }) => {

 return (
    <div className="learner">
       <img src={image} alt="images" />
        <article>
            <p>{name}</p>
            <p>{location}</p>
        </article>
    </div>
 )
}


export default LearnersCard