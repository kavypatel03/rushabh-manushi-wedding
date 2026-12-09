import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { PalaceLayout } from './components/PalaceLayout';
import { RoyalEntrance } from './components/RoyalEntrance';
import { LanguageProvider } from './context/LanguageProvider';
import { HaldiPage } from './pages/HaldiPage';
import { HomePage } from './pages/HomePage';
import { MandapMuhuratPage } from './pages/MandapMuhuratPage';
import { SangeetPage } from './pages/SangeetPage';
import { WeddingDayPage } from './pages/WeddingDayPage';
import { soundEngine } from './utils/soundEngine';
import westernCoupleImg from './assets/custom/western-couple-dance.webp';
import dulhaVarmalaImg from './assets/custom/dulha-varmala.webp';
import dulhanVarmalaImg from './assets/custom/dulhan-varmala.webp';
import marwadiMahelImg from './assets/custom/marwadi-mahel.webp';

const VEIL_STORAGE_KEY = 'rm_shubh_patrika_unveiled';

function AppRoutes() {
  const [isVeilOpen, setIsVeilOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.location.pathname !== '/') return true;
    return window.sessionStorage.getItem(VEIL_STORAGE_KEY) === '1';
  });
  const [soundOn, setSoundOn] = useState(false);
  const [veilKey, setVeilKey] = useState(0);

  useEffect(() => {
    // Preload high-detail ceremony cutouts so navigation to Sangeet & Wedding renders instantaneously
    [westernCoupleImg, dulhaVarmalaImg, dulhanVarmalaImg, marwadiMahelImg].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    return soundEngine.subscribe(setSoundOn);
  }, []);

  const handleUnveil = async (withSound: boolean) => {
    setIsVeilOpen(true);
    try {
      window.sessionStorage.setItem(VEIL_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    if (withSound) {
      soundEngine.playBellChime();
      await soundEngine.startMusic();
    }
  };

  const handleToggleSound = async () => {
    await soundEngine.toggleMusic();
  };

  const handleReplayVeil = () => {
    try {
      window.sessionStorage.removeItem(VEIL_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setIsVeilOpen(false);
    setVeilKey((k) => k + 1);
  };

  return (
    <>
      <RoyalEntrance key={veilKey} isOpen={isVeilOpen} onUnveil={handleUnveil} />

      <PalaceLayout
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onReplayVeil={handleReplayVeil}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/mandap-muhurat" element={<MandapMuhuratPage />} />
          <Route path="/haldi" element={<HaldiPage />} />
          <Route path="/sangeet" element={<SangeetPage />} />
          <Route path="/wedding" element={<WeddingDayPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </PalaceLayout>
    </>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
