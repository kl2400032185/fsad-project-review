import React, { useState } from 'react';
import { homestays, users } from '../../data/mockData';

const AdminDashboard = () => {
  const [listings, setListings] = useState(homestays);

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this listing?")) {
      setListings(listings.filter(item => item.id !== id));
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h3>Admin Panel</h3>
        <ul>
          <li>Manage Users</li>
          <li>Manage Listings</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </aside>
      <main className="main-content">
        <h2>Dashboard Overview</h2>
        
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{users.length}</div>
            <div>Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{listings.length}</div>
            <div>Total Listings</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">128</div>
            <div>Total Bookings</div>
          </div>
        </div>

        <h3>Manage Homestays</h3>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Location</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {listings.map(stay => (
              <tr key={stay.id}>
                <td>{stay.id}</td>
                <td>{stay.title}</td>
                <td>{stay.location}</td>
                <td>₹{stay.price}</td>
                <td>
                  <button className="btn btn-danger" style={{padding: '5px 10px'}} onClick={() => handleDelete(stay.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
};

export default AdminDashboard;