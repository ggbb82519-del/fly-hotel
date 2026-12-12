import { Volume2, VolumeX, Radio, Send } from 'lucide-react';
import { LIGHTING_THEMES, LightingModeId, SITE_CONFIG } from '../config/siteConfig';
import { SynthPreset } from '../utils/psychedelicAudio';
import { CyberCannabisLeaf } from './CyberCannabisLeaf';

interface NavbarProps {
  lightingMode: LightingModeId;
  onChangeLighting: (mode: LightingModeId) => void;
  audioPlaying: boolean;
  audioPreset: SynthPreset;
  onToggleAudio: () => void;
  onSwitchAudioPreset: (preset: SynthPreset) => void;
}

export function Navbar({
  lightingMode,
  onChangeLighting,
  audioPlaying,
  audioPreset,
  onToggleAudio,
  onSwitchAudioPreset,
}: NavbarProps) {
  const theme = LIGHTING_THEMES[lightingMode];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06030D]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-105"
            style={{ boxShadow: `0 0 20px ${theme.glow}` }}
          >
            <CyberCannabisLeaf
              className="h-6 w-6"
              style={{ color: theme.primary }}
              glowColor={theme.glow}
            />
          </div>
          <div>
            <div className="font-display text-xs tracking-[0.22em] text-slate-400">
              {SITE_CONFIG.brandCode}
            </div>
            <div className="text-sm font-black tracking-wide text-white sm:text-base">
              {SITE_CONFIG.brandName}
            </div>
          </div>
        </a>

        {/* Nav Links (Desktop) */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a href="#rooms" className="transition hover:text-white">
            主題房型
          </a>
          <a href="#experience" className="transition hover:text-white">
            感官配備
          </a>
          <a href="#booking" className="transition hover:text-white">
            試算與預約
          </a>
        </nav>

        {/* Controls: Audio Synth + Lighting + Quick Book */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Web Audio Synth Control */}
          <div className="flex items-center rounded-full border border-white/15 bg-white/5 p-1">
            <button
              type="button"
              onClick={onToggleAudio}
              className="flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition"
              style={
                audioPlaying
                  ? {
                      backgroundColor: theme.primary,
                      color: '#fff',
                      boxShadow: `0 0 18px ${theme.glow}`,
                    }
                  : { color: '#cbd5e1' }
              }
              title="開啟／關閉瀏覽器合成迷幻電音氛圍"
            >
              {audioPlaying ? (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>迷幻音場 ON</span>
                  <span className="flex h-3 items-end gap-0.5">
                    <span className="h-full w-0.5 origin-bottom bg-white animate-eq-1" />
                    <span className="h-full w-0.5 origin-bottom bg-white animate-eq-2" />
                    <span className="h-full w-0.5 origin-bottom bg-white animate-eq-3" />
                    <span className="h-full w-0.5 origin-bottom bg-white animate-eq-4" />
                  </span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">開啟電音氛圍</span>
                  <span className="sm:hidden">音效</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onSwitchAudioPreset(audioPreset === 'float' ? 'pulse' : 'float')}
              className="flex items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:text-white"
              title="切換合成器氛圍模式"
            >
              <Radio className="h-3 w-3" style={{ color: theme.primary }} />
              <span>{audioPreset === 'float' ? 'FLOAT' : 'PULSE'}</span>
            </button>
          </div>

          {/* Lighting Selector */}
          <div
            className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1 sm:flex"
            aria-label="燈光氛圍切換"
          >
            {(Object.keys(LIGHTING_THEMES) as LightingModeId[]).map((modeId) => {
              const item = LIGHTING_THEMES[modeId];
              const active = lightingMode === modeId;
              return (
                <button
                  key={modeId}
                  type="button"
                  onClick={() => onChangeLighting(modeId)}
                  className={`h-6 w-6 rounded-full border transition-transform ${
                    active ? 'scale-110 border-white' : 'border-white/20 opacity-65 hover:opacity-100'
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${item.primary}, ${item.secondary})`,
                    boxShadow: active ? `0 0 12px ${item.glow}` : undefined,
                  }}
                  title={`切換燈光：${item.label}`}
                />
              );
            })}
          </div>

          {/* Quick Booking CTA */}
          <a
            href="#booking"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-white transition hover:brightness-110"
            style={{
              background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
              boxShadow: `0 0 20px ${theme.glow}`,
            }}
          >
            <Send className="h-3.5 w-3.5" />
            <span>TG 預約</span>
          </a>
        </div>
      </div>
    </header>
  );
}
