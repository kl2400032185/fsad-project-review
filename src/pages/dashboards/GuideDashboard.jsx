import React from 'react';

const GuideDashboard = () => {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h3>Guide Panel</h3>
        <ul>
          <li>My Recommendations</li>
          <li>Add New Place</li>
          <li>Reviews</li>
        </ul>
      </aside>
      <main className="main-content">
        <h2>Local Guide Dashboard</h2>
        
        <div className="grid" style={{gridTemplateColumns: '1fr 1fr', gap: '30px'}}>
          <div>
            <h3>Add Local Recommendation</h3>
            <form className="card p-20">
              <div className="form-group">
                <label>Place Name</label>
                <input type="text" className="form-control" />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select className="form-control">
                  <option>Food</option>
                  <option>Adventure</option>
                  <option>Culture</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" rows="3"></textarea>
              </div>
              <button className="btn btn-primary">Submit Recommendation</button>
            </form>
          </div>

          <div>
            <h3>My Contributions</h3>
            <div className="card p-20 mb-20">
              <h4>Hidden Waterfall</h4>
              <p className="card-info">Category: Adventure</p>
              <p>Status: Approved</p>
            </div>
            <div className="card p-20">
              <h4>Best Street Food Stall</h4>
              <p className="card-info">Category: Food</p>
              <p>Status: Pending</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default GuideDashboard;