
const BetterCard = ({ image, title, desc }) => {

 return (
    <div className="better aboutbetter">
       <img src={image} alt="images" />
        <h2>{title}</h2>
        <p>{desc}</p>
    </div>
 )
}


export default BetterCard