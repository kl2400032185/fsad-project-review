import React, { useState } from 'react';
import { attractions } from '../data/mockData';
import Card from '../components/Card';
import SearchFilter from '../components/SearchFilter';

const Attractions = () => {
  const [filteredAttractions, setFilteredAttractions] = useState(attractions);

  const handleSearch = (term, state) => {
    const lowerTerm = term.toLowerCase();
    
    const results = attractions.filter(place => {
      const matchesTerm = 
        place.name.toLowerCase().includes(lowerTerm) || 
        place.location.toLowerCase().includes(lowerTerm);
      
      const matchesState = state ? place.location.includes(state) : true;

      return matchesTerm && matchesState;
    });

    setFilteredAttractions(results);
  };

  return (
    <div>
      <SearchFilter onSearch={handleSearch} />

      <div className="container p-20">
        <h2 className="mb-20">Popular Local Attractions</h2>
        <p className="mb-20">Must-visit places recommended by locals and tourists.</p>
        
        {filteredAttractions.length > 0 ? (
          <div className="grid grid-3">
            {filteredAttractions.map(place => (
              <Card 
                key={place.id}
                image={place.image}
                title={place.name}
                subtitle={place.location}
                rating={place.rating}
                buttonText="View Guide"
              />
            ))}
          </div>
        ) : (
          <div className="text-center p-20">
            <h3>No attractions found matching your criteria.</h3>
            <p>Try adjusting your search or filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attractions;