import { CheckCircle2, Flame, Leaf, Shield, Sparkles, Wind, X } from 'lucide-react';
import { RoomItem } from '../data/rooms';
import { LIGHTING_THEMES, LightingModeId } from '../config/siteConfig';

interface RoomDetailModalProps {
  room: RoomItem | null;
  lightingMode: LightingModeId;
  onClose: () => void;
  onBookRoom: (room: RoomItem) => void;
}

export function RoomDetailModal({
  room,
  lightingMode,
  onClose,
  onBookRoom,
}: RoomDetailModalProps) {
  if (!room) return null;

  const theme = LIGHTING_THEMES[lightingMode];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/20 bg-[#0C0618] p-6 sm:p-8 neon-border-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 transition hover:bg-white/15 hover:text-white"
          aria-label="關閉房型介紹"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="font-mono text-xs tracking-widest text-slate-400">{room.code}</div>
        <h3 className="mt-1 text-2xl font-black text-white sm:text-3xl">{room.name}</h3>
        <p className="mt-1 text-sm text-slate-300">{room.subtitle}</p>

        {/* Banner */}
        <div
          className={`mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r ${room.gradientClass} p-4`}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Wind className="h-4 w-4" />
            <span>{room.mistLevel}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Flame className="h-4 w-4" />
            <span>官能刺激指數 {room.intensityLevel} / 5</span>
          </div>
          <div className="text-xs font-semibold text-white/90">{room.areaPing}</div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {room.description}
        </p>

        {/* Terpene Profile */}
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3 text-xs text-emerald-200">
          <Leaf className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            <strong className="text-white">預設香氛霧化調性：</strong>
            {room.terpeneProfile}
          </span>
        </div>

        {/* Equipment List */}
        <div className="mt-6">
          <div className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
            房內專屬設施與感官裝備
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[...room.highlights, ...room.equipment].map((eq) => (
              <div
                key={eq}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: room.accentHex }} />
                <span>{eq}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hygiene & Privacy Note */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-xs leading-relaxed text-emerald-200/90">
          <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <div>
            全館每組退房後皆執行臭氧＋UVC 紫外線雙重消毒，水床床單與懸吊束縛接觸面皆附全新一次性防護套，安全衛生無死角。
          </div>
        </div>

        {/* Footer Price + Action */}
        <div className="mt-6 flex flex-col items-stretch justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
          <div className="flex gap-6">
            <div>
              <div className="text-xs text-slate-400">休息 {room.restHours} 小時</div>
              <div className="font-mono text-xl font-bold text-white">
                NT$ {room.restPrice.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-400">過夜 12 小時</div>
              <div className="font-mono text-xl font-bold text-slate-200">
                NT$ {room.stayPrice.toLocaleString()}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onBookRoom(room);
              onClose();
            }}
            className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white transition hover:brightness-110"
            style={{
              background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
              boxShadow: `0 0 24px ${theme.glow}`,
            }}
          >
            <Sparkles className="h-4 w-4" />
            <span>帶入此房型試算預約</span>
          </button>
        </div>
      </div>
    </div>
  );
}
