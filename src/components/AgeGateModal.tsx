import { Sparkles, Volume2 } from 'lucide-react';
import { LIGHTING_THEMES, LightingModeId, SITE_CONFIG } from '../config/siteConfig';
import { CyberCannabisLeaf } from './CyberCannabisLeaf';

interface AgeGateModalProps {
  lightingMode: LightingModeId;
  onConfirm: (withAudio: boolean) => void;
}

export function AgeGateModal({ lightingMode, onConfirm }: AgeGateModalProps) {
  const theme = LIGHTING_THEMES[lightingMode];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020A]/95 p-4 backdrop-blur-xl">
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/20 bg-[#0C0618] p-7 text-center sm:p-9 neon-border-glow">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-[90px]"
          style={{ backgroundColor: theme.primary, opacity: 0.35 }}
        />

        <div className="relative z-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5">
            <CyberCannabisLeaf
              className="h-9 w-9"
              style={{ color: theme.primary }}
              glowColor={theme.glow}
            />
          </div>

          <div className="font-mono text-xs font-bold tracking-[0.25em] text-slate-400">
            18+ RESTRICTED ZONE // 420 SENSORY MOTEL
          </div>

          <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
            {SITE_CONFIG.brandName}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            本網站包含成人感官精品摩鐵空間介紹、SM 調教設施及成年人專屬主題體驗資訊。
            <br />
            進入前請確認您已年滿 <strong className="text-white">18 歲</strong>（依所在地法定成年年齡為準）。
          </p>

          <div className="mt-7 space-y-3">
            <button
              type="button"
              onClick={() => onConfirm(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white transition hover:brightness-110"
              style={{
                background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                boxShadow: `0 0 26px ${theme.glow}`,
              }}
            >
              <Volume2 className="h-4 w-4" />
              <span>我已滿 18 歲・開啟迷幻音場進入</span>
            </button>

            <button
              type="button"
              onClick={() => onConfirm(false)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 py-3 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>我已滿 18 歲・靜音模式進入</span>
            </button>

            <a
              href="https://www.google.com"
              className="block pt-2 text-xs text-slate-500 underline-offset-4 hover:text-slate-300 hover:underline"
            >
              未滿 18 歲・立即離開本網站
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
