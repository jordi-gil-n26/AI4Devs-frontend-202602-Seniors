import React, { lazy, Suspense } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RecruiterDashboard from './components/RecruiterDashboard';
import AddCandidate from './components/AddCandidateForm';
import Positions from './components/Positions';
import { Spinner } from 'react-bootstrap';

const PositionBoard = lazy(() => import('./components/PositionBoard'));

const LoadingFallback = () => (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
    <Spinner animation="border" role="status">
      <span className="visually-hidden">Cargando…</span>
    </Spinner>
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<RecruiterDashboard />} />
          <Route path="/add-candidate" element={<AddCandidate />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/position/:id" element={<PositionBoard />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;