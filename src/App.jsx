import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Home from './Home';

const routes = [
  { path: '/login', element: <Login /> },
  { path: '/home', element: <Home /> },
  { path: '/', element: <Navigate to="/login" replace /> },
];

const App = () => (
  <Router>
    <Routes>
      {routes.map(r => <Route key={r.path} {...r} />)}
    </Routes>
  </Router>
);

export default App;