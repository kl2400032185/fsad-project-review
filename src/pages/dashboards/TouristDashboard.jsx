import React, { useState } from 'react';
import { homestays, attractions } from '../../data/mockData';
import Card from '../../components/Card';

const TouristDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [maxPrice, setMaxPrice] = useState(5000);

  const filteredStays = homestays.filter(stay => 
    stay.location.toLowerCase().includes(searchTerm.toLowerCase()) && 
    stay.price <= maxPrice
  );

  return (
    <div className="container p-20">
      <h2>Tourist Dashboard</h2>
      
      <div className="search-bar flex-col">
        <div className="flex justify-between items-center" style={{width: '100%'}}>
          <input 
            type="text" 
            placeholder="Search by location (e.g. Goa, Munnar)..." 
            className="form-control" 
            style={{flex: 1, marginRight: '10px'}}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div style={{width: '200px'}}>
            <label>Max Price: ₹{maxPrice}</label>
            <input 
              type="range" 
              min="500" 
              max="10000" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(e.target.value)} 
              style={{width: '100%'}}
            />
          </div>
        </div>
      </div>

      <h3 className="mb-20">Available Homestays</h3>
      <div className="grid grid-3 mb-20">
        {filteredStays.length > 0 ? filteredStays.map(stay => (
          <Card 
            key={stay.id}
            image={stay.image}
            title={stay.title}
            subtitle={stay.location}
            price={stay.price}
            rating={stay.rating}
            buttonText="Book Now"
          />
        )) : <p>No homestays found matching your criteria.</p>}
      </div>

      <h3 className="mb-20">Nearby Attractions</h3>
      <div className="grid grid-3">
        {attractions.slice(0, 3).map(place => (
          <Card 
            key={place.id}
            image={place.image}
            title={place.name}
            subtitle={place.location}
            rating={place.rating}
          />
        ))}
      </div>
    </div>
  );
};

export default TouristDashboard;