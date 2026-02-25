import React, { useState, useEffect } from 'react';
import { homestays } from '../data/mockData';
import Card from '../components/Card';
import SearchFilter from '../components/SearchFilter';

const Homestays = () => {
  const [filteredStays, setFilteredStays] = useState(homestays);

  const handleSearch = (term, state) => {
    const lowerTerm = term.toLowerCase();
    
    const results = homestays.filter(stay => {
      const matchesTerm = 
        stay.title.toLowerCase().includes(lowerTerm) || 
        stay.location.toLowerCase().includes(lowerTerm);
      
      const matchesState = state ? stay.location.includes(state) : true;

      return matchesTerm && matchesState;
    });

    setFilteredStays(results);
  };

  return (
    <div>
      <SearchFilter onSearch={handleSearch} />
      
      <div className="container p-20">
        <h2 className="mb-20">All Homestays</h2>
        <p className="mb-20">Explore our curated list of beautiful homestays with the best prices and ratings.</p>
        
        {filteredStays.length > 0 ? (
          <div className="grid grid-3">
            {filteredStays.map(stay => (
              <Card 
                key={stay.id}
                image={stay.image}
                title={stay.title}
                subtitle={stay.location}
                price={stay.price}
                rating={stay.rating}
                buttonText="Book Now"
              />
            ))}
          </div>
        ) : (
          <div className="text-center p-20">
            <h3>No homestays found matching your criteria.</h3>
            <p>Try adjusting your search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Homestays;