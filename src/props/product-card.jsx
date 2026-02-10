import { Link } from 'react-router-dom';

const ProductCard = ({ image, title, about, link }) => {

 return (
    <div className='product'>
       <img src={image} alt="images" />
        <h2>{title}</h2>
        <p>{about}</p>
        <article className='article'>
            <Link to={link} className='read'>Read more</Link>
        </article>
    </div>
 )
}


export default ProductCard