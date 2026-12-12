import { useEffect, useState } from 'react';
import { LIGHTING_THEMES, LightingModeId } from './config/siteConfig';
import { ROOMS, RoomItem } from './data/rooms';
import { psychedelicAudio, SynthPreset } from './utils/psychedelicAudio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RoomGallery } from './components/RoomGallery';
import { SensorySection } from './components/SensorySection';
import { TelegramBookingSection } from './components/TelegramBookingSection';
import { RoomDetailModal } from './components/RoomDetailModal';
import { AgeGateModal } from './components/AgeGateModal';
import { Footer } from './components/Footer';

const AGE_CONFIRMED_KEY = 'fly_motel_age_verified';

export function App() {
  const [ageVerified, setAgeVerified] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(AGE_CONFIRMED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [lightingMode, setLightingMode] = useState<LightingModeId>('cyber-purple');
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);
  const [audioPreset, setAudioPreset] = useState<SynthPreset>('float');
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOMS[2].id);
  const [inspectingRoom, setInspectingRoom] = useState<RoomItem | null>(null);

  useEffect(() => {
    const theme = LIGHTING_THEMES[lightingMode];
    const root = document.documentElement;
    root.style.setProperty('--neon-primary', theme.primary);
    root.style.setProperty('--neon-secondary', theme.secondary);
    root.style.setProperty('--neon-glow', theme.glow);
  }, [lightingMode]);

  useEffect(() => {
    return () => {
      psychedelicAudio.stop();
    };
  }, []);

  const handleToggleAudio = async () => {
    const nextState = await psychedelicAudio.toggle(audioPreset);
    setAudioPlaying(nextState);
  };

  const handleSwitchAudioPreset = async (preset: SynthPreset) => {
    setAudioPreset(preset);
    await psychedelicAudio.switchPreset(preset);
  };

  const handleAgeConfirm = async (withAudio: boolean) => {
    try {
      sessionStorage.setItem(AGE_CONFIRMED_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
    setAgeVerified(true);
    if (withAudio) {
      await psychedelicAudio.start(audioPreset);
      setAudioPlaying(true);
    }
  };

  const handleSelectRoomForBooking = (room: RoomItem) => {
    setSelectedRoomId(room.id);
    const el = document.getElementById('booking');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#06030D] text-slate-100 cyber-grid">
      {!ageVerified && (
        <AgeGateModal lightingMode={lightingMode} onConfirm={handleAgeConfirm} />
      )}

      <Navbar
        lightingMode={lightingMode}
        onChangeLighting={setLightingMode}
        audioPlaying={audioPlaying}
        audioPreset={audioPreset}
        onToggleAudio={handleToggleAudio}
        onSwitchAudioPreset={handleSwitchAudioPreset}
      />

      <main>
        <HeroSection
          lightingMode={lightingMode}
          onChangeLighting={setLightingMode}
          audioPlaying={audioPlaying}
          onToggleAudio={handleToggleAudio}
        />

        <RoomGallery
          lightingMode={lightingMode}
          selectedRoomId={selectedRoomId}
          onInspectRoom={setInspectingRoom}
          onSelectRoomForBooking={handleSelectRoomForBooking}
        />

        <SensorySection
          lightingMode={lightingMode}
          audioPlaying={audioPlaying}
          audioPreset={audioPreset}
          onToggleAudio={handleToggleAudio}
          onSwitchAudioPreset={handleSwitchAudioPreset}
        />

        <TelegramBookingSection
          lightingMode={lightingMode}
          selectedRoomId={selectedRoomId}
          onSelectRoomId={setSelectedRoomId}
        />
      </main>

      <Footer />

      <RoomDetailModal
        room={inspectingRoom}
        lightingMode={lightingMode}
        onClose={() => setInspectingRoom(null)}
        onBookRoom={handleSelectRoomForBooking}
      />
    </div>
  );
}

export default App;
