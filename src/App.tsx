import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TweaksProvider } from './providers/TweaksProvider';
import { TweaksPanel } from './components/TweaksPanel';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import './styles.css';

function App() {
  return (
    <TweaksProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pricing" element={<PricingPage />} />
        </Routes>
        <TweaksPanel />
      </BrowserRouter>
    </TweaksProvider>
  );
}

export default App;
