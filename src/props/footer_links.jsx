import { Link } from 'react-router-dom';

const FooterLinks = ({ title, items }) => {

 return (
    <div className='flink'>
        <p>
            {title}
        </p>
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              <Link to={item.href} className='fsublink'>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
    </div>
 )
}


export default FooterLinks