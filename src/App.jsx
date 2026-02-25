import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Explore from './pages/Explore';
import Homestays from './pages/Homestays';
import Attractions from './pages/Attractions';

// Dashboards
import AdminDashboard from './pages/dashboards/AdminDashboard';
import HostDashboard from './pages/dashboards/HostDashboard';
import TouristDashboard from './pages/dashboards/TouristDashboard';
import GuideDashboard from './pages/dashboards/GuideDashboard';

function App() {
  return (
    <Router>
      <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/homestays" element={<Homestays />} />
            <Route path="/attractions" element={<Attractions />} />
            
            {/* Role Based Routes */}
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
            <Route path="/dashboard/host" element={<HostDashboard />} />
            <Route path="/dashboard/tourist" element={<TouristDashboard />} />
            <Route path="/dashboard/guide" element={<GuideDashboard />} />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;