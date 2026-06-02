import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './Pages/HomePage';
import PortfolioPage from './Pages/PortfolioPage';

export default function App() {
  return(
    <main>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
      </Routes>
    </main>
  )
}