import React, { useState } from 'react';

const HostDashboard = () => {
  const [myListings, setMyListings] = useState([
    { id: 1, title: "Green Valley Cottage", bookings: 5 }
  ]);

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h3>Host Panel</h3>
        <ul>
          <li>My Listings</li>
          <li>Add New Listing</li>
          <li>Bookings</li>
          <li>Earnings</li>
        </ul>
      </aside>
      <main className="main-content">
        <h2>Welcome, Host!</h2>
        
        <div className="grid" style={{gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
          <div>
            <h3>Add New Listing</h3>
            <form className="card p-20">
              <div className="form-group">
                <label>Property Title</label>
                <input type="text" className="form-control" />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" className="form-control" />
              </div>
              <div className="form-group">
                <label>Price per Night (₹)</label>
                <input type="number" className="form-control" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" rows="3"></textarea>
              </div>
              <button className="btn btn-primary">Publish Listing</button>
            </form>
          </div>

          <div>
            <h3>My Active Listings</h3>
            {myListings.map(item => (
              <div key={item.id} className="card p-20 mb-20">
                <h4>{item.title}</h4>
                <p>Active Bookings: {item.bookings}</p>
                <button className="btn btn-outline" style={{marginTop: '10px'}}>Manage</button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default HostDashboard;