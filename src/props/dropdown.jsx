import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const DynamicDropdown = ({ title, items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 400);
  };
 return (
    <div className="dropdown-container" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <p onClick={() => setIsOpen(!isOpen)}>
            {title}
        </p>

        {isOpen && (
        <ul>
          {items.map((item, index) => (
            <li key={index} className='list'>
              <Link to={item.href} className="navlink" >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
 )
}


export default DynamicDropdown