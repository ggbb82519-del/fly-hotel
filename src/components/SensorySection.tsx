import { AudioWaveform, Lock, ShieldCheck, Sparkles, Volume2, Wind } from 'lucide-react';
import { LIGHTING_THEMES, LightingModeId } from '../config/siteConfig';
import { SynthPreset } from '../utils/psychedelicAudio';

interface SensorySectionProps {
  lightingMode: LightingModeId;
  audioPlaying: boolean;
  audioPreset: SynthPreset;
  onToggleAudio: () => void;
  onSwitchAudioPreset: (preset: SynthPreset) => void;
}

export function SensorySection({
  lightingMode,
  audioPlaying,
  audioPreset,
  onToggleAudio,
  onSwitchAudioPreset,
}: SensorySectionProps) {
  const theme = LIGHTING_THEMES[lightingMode];

  const pillars = [
    {
      icon: Wind,
      title: '超音波迷幻水霧',
      desc: '全房標配低噪聲超音波冷霧機，搭配佛手柑與白鼠尾草天然芳香精油，三分鐘營造雲端漫步體感。',
    },
    {
      icon: Sparkles,
      title: '零重力懸吊與仰望舞台',
      desc: '天花板預埋 250kg 承重靜音馬達吊點，結合正下方 360° 絲絨軟墊，完美實現「我在上面飛妳在下面吹」空間動線。',
    },
    {
      icon: Lock,
      title: '雙層氣密隱私車庫',
      desc: '全館無接觸自助車庫入場，錄音室等級雙層隔音門與獨立排風系統，把所有聲音與秘密徹底鎖在房內。',
    },
    {
      icon: ShieldCheck,
      title: '醫療級 UVC 臭氧消毒',
      desc: '每組退房後強制 45 分鐘臭氧循環與 UVC 消毒，情趣備品皆採獨立真空密封包裝，刺激與安全兼具。',
    },
  ];

  return (
    <section id="experience" className="relative border-y border-white/10 bg-white/[0.02] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: 4 Pillars */}
          <div className="lg:col-span-7">
            <div
              className="font-mono text-xs font-bold uppercase tracking-[0.24em]"
              style={{ color: theme.primary }}
            >
              02 // SENSORY ARCHITECTURE
            </div>
            <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              專為極致感官打造的高空體驗
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              不靠廉價花俏裝潢，我們用真實的聲學、霧氣流體與人體工學懸吊設計，放大每一次呼吸與觸碰。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-[#0C0618]/80 p-5 transition hover:border-white/25"
                  >
                    <div
                      className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
                      style={{ color: theme.primary }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Web Audio Synthesizer Deck */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#0C0618] p-6 sm:p-7 neon-border-glow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AudioWaveform className="h-5 w-5" style={{ color: theme.primary }} />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                    WEB AUDIO SYNTH DECK
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                    audioPlaying
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {audioPlaying ? 'LIVE SIGNAL' : 'STANDBY'}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-black text-white">迷幻電音氛圍即時試聽</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                無須下載任何音檔，直接透過瀏覽器 Web Audio 合成器產生 55Hz 低頻震動與迷幻和弦掃頻，提前感受入房後的催情音場。
              </p>

              {/* Preset Switcher */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onSwitchAudioPreset('float')}
                  className={`rounded-xl border p-3 text-left transition ${
                    audioPreset === 'float'
                      ? 'border-white/45 bg-white/10 text-white'
                      : 'border-white/10 bg-black/30 text-slate-400 hover:border-white/25'
                  }`}
                >
                  <div className="font-mono text-xs font-bold">MODE A // FLOAT</div>
                  <div className="mt-1 text-[11px] opacity-80">慢速漂浮・深沉呼吸低音</div>
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchAudioPreset('pulse')}
                  className={`rounded-xl border p-3 text-left transition ${
                    audioPreset === 'pulse'
                      ? 'border-white/45 bg-white/10 text-white'
                      : 'border-white/10 bg-black/30 text-slate-400 hover:border-white/25'
                  }`}
                >
                  <div className="font-mono text-xs font-bold">MODE B // PULSE</div>
                  <div className="mt-1 text-[11px] opacity-80">92 BPM 霓虹脈衝律動</div>
                </button>
              </div>

              {/* Visualizer Bars */}
              <div className="mt-5 flex h-16 items-end justify-center gap-1.5 rounded-2xl border border-white/10 bg-black/60 px-6 py-3">
                {[0.4, 0.7, 0.9, 0.55, 1, 0.65, 0.85, 0.5, 0.95, 0.6, 0.75, 0.45].map(
                  (heightRatio, idx) => (
                    <span
                      key={idx}
                      className={`w-2 rounded-full transition-all duration-300 ${
                        audioPlaying ? 'animate-pulse' : 'opacity-25'
                      }`}
                      style={{
                        height: audioPlaying ? `${Math.round(heightRatio * 100)}%` : '20%',
                        background: `linear-gradient(180deg, ${theme.primary}, ${theme.secondary})`,
                        animationDelay: `${idx * 90}ms`,
                      }}
                    />
                  )
                )}
              </div>

              <button
                type="button"
                onClick={onToggleAudio}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white transition hover:brightness-110"
                style={{
                  background: audioPlaying
                    ? 'rgba(255,255,255,0.12)'
                    : `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                  boxShadow: audioPlaying ? undefined : `0 0 24px ${theme.glow}`,
                }}
              >
                <Volume2 className="h-4 w-4" />
                <span>{audioPlaying ? '關閉迷幻電音音場' : '立即開啟迷幻電音音場'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
