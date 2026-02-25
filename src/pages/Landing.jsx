import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <div className="container">
          <h1>Find Your Perfect Stay with Local Insights</h1>
          <p>Discover unique homestays and experience local culture like never before.</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <Link to="/explore" className="btn btn-primary">Explore Now</Link>
            <Link to="/register" className="btn btn-outline" style={{borderColor: 'white', color: 'white'}}>Join Us</Link>
          </div>
        </div>
      </div>

      {/* Search & Intro Section */}
      <div className="search-section">
        <div className="container">
          <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', color: '#555' }}>
            Discover your perfect homestay with ease. Search by property name, city, or destination to find stays that match your travel plans. Use the state filter to explore locations across India. Quickly browse, compare, and choose authentic homes tailored to your comfort, budget, and experience preferences.
          </p>
          <div className="search-container">
            <input type="text" placeholder="Where do you want to go?" className="search-input" />
            <input type="text" placeholder="Check-in / Check-out" className="search-input" />
            <button className="btn btn-primary">Search</button>
          </div>
        </div>
      </div>

      {/* About / Why Choose Us Section */}
      <div className="about-section" style={{ marginTop: 0 }}>
        <div className="container">
          <h2 className="text-center mb-20">Why Choose Way2Stay?</h2>
          <p className="text-center mb-20" style={{maxWidth: '700px', margin: '0 auto 40px'}}>
            At Way2Stay, we connect travelers with unique and comfortable homestays across India.
            Whether you seek adventure, relaxation, or cultural experiences, we ensure safe, affordable, and memorable stays.
          </p>
          
          <div className="grid grid-4">
            <div className="feature-card">
              <div className="feature-icon">✔</div>
              <h3>Verified Hosts</h3>
              <p>Trusted locals vetted for your safety.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Booking</h3>
              <p>Safe and seamless payment process.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Affordable Prices</h3>
              <p>Best value for authentic experiences.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎧</div>
              <h3>24/7 Support</h3>
              <p>We are here to help you anytime.</p>
            </div>
          </div>

          <div className="mission-text">
            <p>
              At Way2Stay, we believe travel should be more than just booking a room — it should be about creating meaningful memories. Our platform connects you with trusted local hosts, unique stays, and personalized experiences that bring you closer to the heart of every destination. Whether you're planning a peaceful getaway, a family vacation, or an adventurous trip, we make your journey comfortable, safe, and unforgettable.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;