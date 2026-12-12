import { useState } from 'react';
import { ROOM_CATEGORIES, ROOMS, RoomCategory, RoomItem } from '../data/rooms';
import { LIGHTING_THEMES, LightingModeId } from '../config/siteConfig';
import { RoomCard } from './RoomCard';

interface RoomGalleryProps {
  lightingMode: LightingModeId;
  selectedRoomId: string;
  onInspectRoom: (room: RoomItem) => void;
  onSelectRoomForBooking: (room: RoomItem) => void;
}

export function RoomGallery({
  lightingMode,
  selectedRoomId,
  onInspectRoom,
  onSelectRoomForBooking,
}: RoomGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<RoomCategory>('all');
  const theme = LIGHTING_THEMES[lightingMode];

  const filteredRooms =
    activeCategory === 'all'
      ? ROOMS
      : ROOMS.filter((room) => room.category === activeCategory);

  return (
    <section id="rooms" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div
              className="font-mono text-xs font-bold uppercase tracking-[0.24em]"
              style={{ color: theme.primary }}
            >
              01 // SENSORY SUITES LINEUP
            </div>
            <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              5 大階梯式迷幻主題房型
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              從入門級草本水霧感官房，到頂規 60 坪派對聖殿。所有空間皆標配隔音氣密門與無接觸隱私車庫。
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {ROOM_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-transparent text-white'
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                  style={
                    active
                      ? {
                          background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                          boxShadow: `0 0 18px ${theme.glow}`,
                        }
                      : undefined
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              lightingMode={lightingMode}
              isSelectedForBooking={selectedRoomId === room.id}
              onInspect={onInspectRoom}
              onSelectForBooking={onSelectRoomForBooking}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
