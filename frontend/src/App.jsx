import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import ActorPage from './pages/ActorPage';
import DirectorPage from './pages/DirectorPage';
import AnalyticsPage from './pages/AnalyticsPage';
import FavouritesPage from './pages/FavouritesPage';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movies/:id" element={<MovieDetailsPage />} />
        <Route path="/actors/:name" element={<ActorPage />} />
        <Route path="/directors/:name" element={<DirectorPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/favourites" element={<FavouritesPage />} />
      </Routes>
    </div>
  );
}