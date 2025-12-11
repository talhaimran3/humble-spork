//e-commerce/frontend/src/mainpages/homepage/MainContainer3.jsx
import { Link } from 'react-router-dom';
import '../../../styles/MainContainer3.css';

const MainContainer3 = () => {
  // Categories data - updated links to match your routes
  const categories = [
    { id: 1, name: 'Cameras', link: '/cameras' },
    { id: 2, name: 'Computer & Laptop', link: '/computers&laptops' },
    { id: 3, name: 'Headphones', link: '/headphones' },
    { id: 4, name: 'Video Games', link: '/videogames' },
    { id: 5, name: 'Watches', link: '/watches' },
  ];

  return (
    <div className="main-container3">
      <div className="categories-section">
        <h2 className="categories-title">Popular Categories</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.link}
              className="category-link"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainContainer3;