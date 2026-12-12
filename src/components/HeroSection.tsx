import { ArrowDown, ShieldCheck, Sparkles, Volume2, Wind, Zap } from 'lucide-react';
import { LIGHTING_THEMES, LightingModeId, SITE_CONFIG } from '../config/siteConfig';
import { CyberCannabisLeaf } from './CyberCannabisLeaf';

interface HeroSectionProps {
  lightingMode: LightingModeId;
  onChangeLighting: (mode: LightingModeId) => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

export function HeroSection({
  lightingMode,
  onChangeLighting,
  audioPlaying,
  onToggleAudio,
}: HeroSectionProps) {
  const theme = LIGHTING_THEMES[lightingMode];

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
      {/* Ambient Dynamic Glow Blobs */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: theme.primary, opacity: 0.24 }}
      />
      <div
        className="pointer-events-none absolute -right-24 top-24 h-[460px] w-[460px] rounded-full blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: theme.secondary, opacity: 0.22 }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur">
              <span
                className="inline-block h-2 w-2 rounded-full animate-pulse"
                style={{ backgroundColor: theme.primary }}
              />
              <span className="font-mono tracking-wider" style={{ color: theme.primary }}>
                18+ ADULT CYBER MOTEL
              </span>
              <span className="text-slate-400">・</span>
              <span>{SITE_CONFIG.locationHint}</span>
            </div>

            <h1 className="text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              <span className="block">我在上面飛</span>
              <span
                className="mt-1 block bg-clip-text text-transparent neon-text-glow"
                style={{
                  backgroundImage: `linear-gradient(90deg, #ffffff 0%, ${theme.primary} 48%, ${theme.secondary} 100%)`,
                }}
              >
                妳在下面吹
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              把都市喧囂鎖在氣密車庫之外。結合<strong className="text-white">420 霓虹葉脈光影</strong>、
              <strong className="text-white">天然植物萜烯芳香濃霧</strong>、
              <strong className="text-white">電動零重力飛翔吊椅</strong>與
              <strong className="text-white">全景防霧鏡面水床</strong>
              ——今晚不用去阿姆斯特丹，在這裡直接起飛降落。
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#rooms"
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white transition hover:scale-[1.02] hover:brightness-110"
                style={{
                  background: `linear-gradient(95deg, ${theme.primary}, ${theme.secondary})`,
                  boxShadow: `0 0 32px ${theme.glow}`,
                }}
              >
                <Sparkles className="h-4 w-4" />
                <span>探索 5 大高空主題房</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
              >
                <span>休息 / 過夜試算 & TG 預約</span>
              </a>

              <button
                type="button"
                onClick={onToggleAudio}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-black/40 px-4 py-3.5 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
              >
                <Volume2 className="h-4 w-4" style={{ color: theme.primary }} />
                <span>{audioPlaying ? '暫停迷幻電音' : '試聽房內電音氛圍'}</span>
              </button>
            </div>

            {/* Interactive Lighting Mode Switcher */}
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
              <div className="mb-2.5 flex items-center justify-between text-xs text-slate-400">
                <span className="font-mono uppercase tracking-wider">
                  ROOM AMBIENT PREVIEW // 即時切換全館光影氛圍
                </span>
                <span className="font-semibold text-white">{theme.label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(Object.keys(LIGHTING_THEMES) as LightingModeId[]).map((modeId) => {
                  const item = LIGHTING_THEMES[modeId];
                  const isActive = lightingMode === modeId;
                  return (
                    <button
                      key={modeId}
                      type="button"
                      onClick={() => onChangeLighting(modeId)}
                      className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        isActive
                          ? 'border-white/50 bg-white/10 text-white'
                          : 'border-white/10 bg-black/30 text-slate-400 hover:border-white/25 hover:text-slate-200'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          background: `linear-gradient(135deg, ${item.primary}, ${item.secondary})`,
                          boxShadow: isActive ? `0 0 10px ${item.primary}` : undefined,
                        }}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Hero Visual Card (Cyberpunk Spatial Blueprint) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0C0618]/90 p-6 neon-border-glow">
              <div
                className="pointer-events-none absolute inset-0 opacity-30 transition-all duration-700"
                style={{
                  background: `radial-gradient(circle at 75% 20%, ${theme.primary}, transparent 55%), radial-gradient(circle at 20% 85%, ${theme.secondary}, transparent 55%)`,
                }}
              />

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] tracking-widest text-slate-300">
                    {theme.badgeText}
                  </span>
                  <span className="font-mono text-xs text-slate-400">ALTITUDE // 420M</span>
                </div>

                {/* Abstract Neon Elevation Graphic + 420 Cyber Leaf */}
                <div className="relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/55 p-6 text-center">
                  <CyberCannabisLeaf
                    className="pointer-events-none absolute h-44 w-44 opacity-15 transition-all duration-700"
                    style={{ color: theme.primary }}
                    glowColor={theme.glow}
                  />
                  <div
                    className="absolute inset-x-8 top-6 h-px opacity-70"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${theme.primary}, transparent)`,
                    }}
                  />
                  <div className="animate-float relative z-10 flex flex-col items-center">
                    <div
                      className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1 font-mono text-[11px] font-bold tracking-[0.22em] text-white"
                      style={{
                        borderColor: theme.primary,
                        boxShadow: `0 0 22px ${theme.glow}`,
                      }}
                    >
                      <CyberCannabisLeaf className="h-3.5 w-3.5" style={{ color: theme.primary }} />
                      <span>UPPER // 420 高空懸吊區</span>
                    </div>
                    <div className="my-3 h-10 w-px bg-gradient-to-b from-white/70 to-transparent" />
                    <div
                      className="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-200 backdrop-blur"
                      style={{ boxShadow: `0 8px 30px -10px ${theme.glow}` }}
                    >
                      LOWER // 360° 仰望絲絨與濃霧氣場
                    </div>
                  </div>
                  <div className="relative z-10 mt-5 font-mono text-[10px] tracking-[0.2em] text-slate-400">
                    420 HAZE × ZERO-G SUSPENSION × UV LASER
                  </div>
                </div>

                {/* Feature Pills */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl border border-white/10 bg-black/40 p-3">
                    <Wind className="mx-auto mb-1.5 h-4 w-4" style={{ color: theme.primary }} />
                    <div className="text-xs font-bold text-white">水霧迷幻</div>
                    <div className="text-[11px] text-slate-400">草本芳香冷霧</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/40 p-3">
                    <Zap className="mx-auto mb-1.5 h-4 w-4" style={{ color: theme.secondary }} />
                    <div className="text-xs font-bold text-white">高空懸吊</div>
                    <div className="text-[11px] text-slate-400">250kg 靜音電動</div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/40 p-3">
                    <ShieldCheck className="mx-auto mb-1.5 h-4 w-4 text-emerald-400" />
                    <div className="text-xs font-bold text-white">極致隱私</div>
                    <div className="text-[11px] text-slate-400">車庫無接觸入房</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
