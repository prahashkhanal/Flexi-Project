import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Drivers from './pages/Drivers';
import Constructors from './pages/Constructors';
import Circuits from './pages/Circuits';
import Fixtures from './pages/Fixtures';
import Standings from './pages/Standings';
// import History from './pages/History'; // REMOVED
import RaceDetails from './pages/RaceDetails';
import DriverDetails from './pages/DriverDetails';
import ConstructorDetails from './pages/ConstructorDetails';
import Records from './pages/Records'; // NEW: Import the Records page
import Predict from './pages/Predict';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider } from './context/AuthContext';

import './App.css'; // Global styles

function App() {
  // Authentication state and functions are no longer needed
  // as we've removed auth functionality.

  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <main>
          <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/constructors" element={<Constructors />} />
        <Route path="/circuits" element={<Circuits />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/standings" element={<Standings />} />
        <Route path="/records" element={<Records />} /> {/* NEW: Records route */}
        <Route path="/predict" element={<Predict />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/races/:year/:round" element={<RaceDetails />} />
        <Route path="/drivers/:driverId" element={<DriverDetails />} />
        <Route path="/constructors/:constructorId" element={<ConstructorDetails />} />
        <Route path="/race/:season/:round" element={<RaceDetails />} /> 
        {/* Add more specific routes like /driver/:id, /circuit/:id if needed */}
        {/* Fallback for unknown routes */}
        <Route path="*" element={<Home />} /> 
          </Routes>
        </main>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;