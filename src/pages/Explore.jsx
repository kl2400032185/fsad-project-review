import React, { useState } from 'react';
import { homestays, attractions } from '../data/mockData';
import Card from '../components/Card';
import SearchFilter from '../components/SearchFilter';

const Explore = () => {
  const [filteredHomestays, setFilteredHomestays] = useState(homestays.slice(0, 3));
  const [filteredAttractions, setFilteredAttractions] = useState(attractions.slice(0, 3));
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (term, state) => {
    setIsSearching(true);
    const lowerTerm = term.toLowerCase();

    // Filter Homestays
    const stayResults = homestays.filter(stay => {
      const matchesTerm = stay.title.toLowerCase().includes(lowerTerm) || stay.location.toLowerCase().includes(lowerTerm);
      const matchesState = state ? stay.location.includes(state) : true;
      return matchesTerm && matchesState;
    });

    // Filter Attractions
    const attractionResults = attractions.filter(place => {
      const matchesTerm = place.name.toLowerCase().includes(lowerTerm) || place.location.toLowerCase().includes(lowerTerm);
      const matchesState = state ? place.location.includes(state) : true;
      return matchesTerm && matchesState;
    });

    setFilteredHomestays(stayResults);
    setFilteredAttractions(attractionResults);
  };

  return (
    <div>
      <SearchFilter onSearch={handleSearch} />

      <div className="container p-20">
        <h1 className="text-center mb-20">Explore Way2Stay</h1>
        
        <section className="mb-20">
          <h2 className="mb-20" style={{borderBottom: '2px solid var(--primary-color)', display: 'inline-block'}}>
            {isSearching ? 'Homestay Results' : 'Trending Homestays'}
          </h2>
          {filteredHomestays.length > 0 ? (
            <div className="grid grid-3">
              {filteredHomestays.map(stay => (
                <Card 
                  key={stay.id}
                  image={stay.image}
                  title={stay.title}
                  subtitle={stay.location}
                  price={stay.price}
                  rating={stay.rating}
                  buttonText="Check Availability"
                />
              ))}
            </div>
          ) : <p>No homestays found.</p>}
        </section>

        <section className="mt-20">
          <h2 className="mb-20" style={{borderBottom: '2px solid var(--primary-color)', display: 'inline-block'}}>
            {isSearching ? 'Attraction Results' : 'Nearby Adventures'}
          </h2>
          {filteredAttractions.length > 0 ? (
            <div className="grid grid-3">
              {filteredAttractions.map(place => (
                <Card 
                  key={place.id}
                  image={place.image}
                  title={place.name}
                  subtitle={place.location}
                  rating={place.rating}
                  buttonText="Learn More"
                />
              ))}
            </div>
          ) : <p>No attractions found.</p>}
        </section>
      </div>
    </div>
  );
};

export default Explore;