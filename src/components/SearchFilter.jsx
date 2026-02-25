import React, { useState } from 'react';

const SearchFilter = ({ onSearch }) => {
  const [term, setTerm] = useState('');
  const [state, setState] = useState('');

  const handleSearch = () => {
    onSearch(term, state);
  };

  const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  return (
    <div className="search-section" style={{ padding: '30px 20px', marginBottom: '30px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <div className="container">
        <p style={{ marginBottom: '20px', color: '#555', fontSize: '1.1rem', textAlign: 'center', maxWidth: '900px', margin: '0 auto 20px' }}>
          Discover your perfect homestay with ease. Search by property name, city, or destination to find stays that match your travel plans. Use the state filter to explore locations across India. Quickly browse, compare, and choose authentic homes tailored to your comfort, budget, and experience preferences.
        </p>
        <div className="search-container" style={{ marginTop: '0', display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <input 
            type="text" 
            placeholder="Search Property, City or Destination..." 
            className="search-input"
            style={{ flex: '1 1 300px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <select 
            className="search-input" 
            style={{ flex: '0 0 200px', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: 'white' }}
            value={state}
            onChange={(e) => setState(e.target.value)}
          >
            <option value="">All States</option>
            {indianStates.map((stateName) => (
              <option key={stateName} value={stateName}>{stateName}</option>
            ))}
          </select>
          <button className="btn btn-primary" onClick={handleSearch} style={{ padding: '12px 30px' }}>Search</button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;