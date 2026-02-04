
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './screens/Landing';
import Dashboard from './screens/Dashboard';
import Lab from './screens/Lab';
import Nutritionist from './screens/Nutritionist';
import Remedies from './screens/Remedies';
import PlantDetail from './screens/PlantDetail';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/nutritionist" element={<Nutritionist />} />
        <Route path="/remedies" element={<Remedies />} />
        <Route path="/plant/:id" element={<PlantDetail />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default App;
