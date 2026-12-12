import { useState } from 'react';
import { Eye, Flame, ImagePlus, Sparkles, Wind } from 'lucide-react';
import { RoomItem } from '../data/rooms';
import { LIGHTING_THEMES, LightingModeId } from '../config/siteConfig';
import { CyberCannabisLeaf } from './CyberCannabisLeaf';

interface RoomCardProps {
  room: RoomItem;
  lightingMode: LightingModeId;
  isSelectedForBooking: boolean;
  onInspect: (room: RoomItem) => void;
  onSelectForBooking: (room: RoomItem) => void;
}

export function RoomCard({
  room,
  lightingMode,
  isSelectedForBooking,
  onInspect,
  onSelectForBooking,
}: RoomCardProps) {
  const [imgError, setImgError] = useState(false);
  const theme = LIGHTING_THEMES[lightingMode];

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-[#0C0618]/90 transition-all duration-300 hover:-translate-y-1 ${
        isSelectedForBooking ? 'border-white/50' : 'border-white/10 hover:border-white/25'
      }`}
      style={
        isSelectedForBooking
          ? { boxShadow: `0 0 36px -6px ${theme.glow}` }
          : undefined
      }
    >
      {/* Visual Frame: Real Photo OR Styled Cyberpunk Gradient Placeholder */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
        {!imgError ? (
          <img
            src={room.imagePath}
            alt={room.name}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br ${room.gradientClass} p-5`}
          >
            <div className="cyber-grid pointer-events-none absolute inset-0 opacity-60" />
            <CyberCannabisLeaf
              className="pointer-events-none absolute right-4 bottom-3 h-28 w-28 opacity-15"
              style={{ color: room.accentHex }}
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-widest text-white/90 backdrop-blur">
                {room.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur">
                <ImagePlus className="h-3 w-3" />
                public/images/rooms/{room.placeholderFilename}
              </span>
            </div>
            <div className="relative z-10">
              <div className="font-display text-lg font-extrabold tracking-wide text-white/95 drop-shadow">
                {room.name}
              </div>
              <div className="mt-1 text-xs text-white/75">{room.areaPing}</div>
            </div>
          </div>
        )}

        {/* Badges Overlay */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2">
          {room.badge && (
            <span
              className="rounded-full px-3 py-1 text-[11px] font-extrabold text-white shadow-lg"
              style={{
                background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
              }}
            >
              {room.badge}
            </span>
          )}
        </div>

        {/* Intensity Dots */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 backdrop-blur">
          <Flame className="h-3.5 w-3.5" style={{ color: room.accentHex }} />
          <span className="font-mono text-[10px] text-slate-200">
            LV.{room.intensityLevel}/5
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="font-mono text-[11px] tracking-wider text-slate-400">{room.tierLabel}</div>
        <h3 className="mt-1 text-xl font-black text-white">{room.name}</h3>
        <p className="mt-1 text-xs font-medium text-slate-300">{room.subtitle}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-400">
          {room.description}
        </p>

        {/* Mist & Highlights */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200">
            <Wind className="h-3 w-3" style={{ color: room.accentHex }} />
            {room.mistLevel}
          </span>
          {room.highlights.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Pricing + Actions */}
        <div className="mt-6 border-t border-white/10 pt-4">
          <div className="mb-4 flex items-baseline justify-between">
            <div>
              <span className="text-xs text-slate-400">休息 {room.restHours}H</span>
              <div className="font-mono text-xl font-bold text-white">
                NT$ {room.restPrice.toLocaleString()}
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400">過夜 12H</span>
              <div className="font-mono text-base font-semibold text-slate-200">
                NT$ {room.stayPrice.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onInspect(room)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/10"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>細節規格</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectForBooking(room)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
              style={{
                background: isSelectedForBooking
                  ? `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`
                  : 'rgba(255,255,255,0.12)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isSelectedForBooking ? '已選此房' : '選此房預約'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
