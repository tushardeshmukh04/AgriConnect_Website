import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/Home.css';

const Home = () => {
  const { logout, user } = useContext(AuthContext);
  const location = useLocation();
  const isRegistered = new URLSearchParams(location.search).get('registered') === 'true';

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/">AgriConnect</Link>
        </div>
        <ul className="navbar-links">
          <li>
            <Link to="/post-crop">Post Crop</Link>
          </li>
          <li>
            <Link to="/browse-crops">Browse Crops</Link>
          </li>
          <li>
            <Link to="/post-service">Post Service</Link>
          </li>
          <li>
            <Link to="/browse-services">Browse Services</Link>
          </li>
          {!user && !isRegistered && (
            <li>
              <Link to="/register" className="btn btn-secondary">Register</Link>
            </li>
          )}
          {!user && isRegistered && (
            <li>
              <Link to="/login" className="btn btn-secondary">Login</Link>
            </li>
          )}
          {user && (
            <li>
              <button onClick={logout} className="btn btn-primary">Logout</button>
            </li>
          )}
        </ul>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1>Connect, Grow, Thrive with AgriConnect</h1>
          <p>
            Your trusted platform for buying and selling fresh crops, and hiring agricultural
            equipment, machines, and labor services.
          </p>
          <div className="hero-cta">
            <Link to={user ? '/browse-crops' : '/register'} className="btn btn-primary">
              {user ? 'Browse Crops Now' : 'Join AgriConnect'}
            </Link>
            <Link to="/browse-services" className="btn btn-secondary">Explore Services</Link>
          </div>
        </div>
      </header>

      <section className="features-section">
        <h2>Our Features</h2>
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon crop-icon"></div>
            <h3>Crop Marketplace</h3>
            <p>
              Farmers can post fresh crops with details like price, quantity, and location.
              Consumers can browse and buy directly from farmers, ensuring quality and
              transparency.
            </p>
            <Link to="/browse-crops" className="btn btn-secondary">Browse Crops</Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon service-icon"></div>
            <h3>Agricultural Services</h3>
            <p>
              Service providers and laborers offer farm equipment, machines, and labor
              services. Farmers can hire tailored solutions to boost productivity.
            </p>
            <Link to="/browse-services" className="btn btn-secondary">Explore Services</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>AgriConnect</h3>
            <p>Empowering farmers, consumers, and service providers through a seamless platform.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/browse-crops">Browse Crops</Link></li>
              <li><Link to="/browse-services">Browse Services</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p>Email: support@agriconnect.com</p>
            <p>Phone: +91 123-456-7890</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 AgriConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;