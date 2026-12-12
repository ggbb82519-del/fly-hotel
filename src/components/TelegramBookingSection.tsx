import { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Info,
  Moon,
  Send,
  Sparkles,
} from 'lucide-react';
import { ADDON_ITEMS, ROOMS } from '../data/rooms';
import { LIGHTING_THEMES, LightingModeId, SITE_CONFIG } from '../config/siteConfig';

interface TelegramBookingSectionProps {
  lightingMode: LightingModeId;
  selectedRoomId: string;
  onSelectRoomId: (roomId: string) => void;
}

type StayType = 'rest' | 'stay';
type EntryType = 'garage' | 'walk';

export function TelegramBookingSection({
  lightingMode,
  selectedRoomId,
  onSelectRoomId,
}: TelegramBookingSectionProps) {
  const theme = LIGHTING_THEMES[lightingMode];

  const [stayType, setStayType] = useState<StayType>('rest');
  const [entryType, setEntryType] = useState<EntryType>('garage');
  const [dateStr, setDateStr] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState<string>('22:30');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['aroma-mist']);
  const [guestAlias, setGuestAlias] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const selectedRoom = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[2],
    [selectedRoomId]
  );

  const basePrice = stayType === 'rest' ? selectedRoom.restPrice : selectedRoom.stayPrice;

  const chosenAddonObjects = useMemo(
    () => ADDON_ITEMS.filter((item) => selectedAddons.includes(item.id)),
    [selectedAddons]
  );

  const addonsTotal = useMemo(
    () => chosenAddonObjects.reduce((sum, item) => sum + item.price, 0),
    [chosenAddonObjects]
  );

  const grandTotal = basePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const bookingMessage = useMemo(() => {
    const addonLines =
      chosenAddonObjects.length > 0
        ? chosenAddonObjects
            .map((a) => `  • ${a.name} (+NT$${a.price.toLocaleString()})`)
            .join('\n')
        : '  • 無額外加購';

    return [
      `【${SITE_CONFIG.brandName} // 私密預約申請】`,
      `━━━━━━━━━━━━━━━━━━`,
      `■ 預約房型：${selectedRoom.name} (${selectedRoom.code})`,
      `■ 入住方案：${stayType === 'rest' ? `休息 ${selectedRoom.restHours} 小時` : '過夜 12 小時'} (NT$${basePrice.toLocaleString()})`,
      `■ 預計抵達：${dateStr} ${timeSlot}`,
      `■ 入場方式：${entryType === 'garage' ? '隱私車庫直達（免下車）' : '密道步行入場'}`,
      `■ 預設燈光：${theme.label}`,
      `■ 預設香氛：${selectedRoom.terpeneProfile}`,
      `■ 選購備品與服務：\n${addonLines}`,
      `■ 稱呼／車號後四碼：${guestAlias.trim() || '現場私訊確認'}`,
      `■ 特別備註：${note.trim() || '無'}`,
      `━━━━━━━━━━━━━━━━━━`,
      `★ 預估總金額：NT$ ${grandTotal.toLocaleString()}（現場／無接觸核對房況後生效）`,
    ].join('\n');
  }, [
    selectedRoom,
    stayType,
    basePrice,
    dateStr,
    timeSlot,
    entryType,
    theme.label,
    chosenAddonObjects,
    guestAlias,
    note,
    grandTotal,
  ]);

  const cleanTgUsername = SITE_CONFIG.telegramUsername.replace(/^@/, '').trim();
  const isDefaultPlaceholder = cleanTgUsername === 'your_motel_tg' || cleanTgUsername === '';
  const telegramUrl = `https://t.me/${cleanTgUsername}?text=${encodeURIComponent(bookingMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = bookingMessage;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="booking" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div
            className="font-mono text-xs font-bold uppercase tracking-[0.24em]"
            style={{ color: theme.primary }}
          >
            03 // TELEGRAM PRIVATE CONCIERGE
          </div>
          <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
            即時試算 & 一鍵傳送 Telegram 預約
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            不留電話、不留個資在網頁資料庫。選好房型、時段與感官備品後，一鍵複製或直接帶入 Telegram 私訊確認空房與車庫入口。
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Calculator Form */}
          <div className="space-y-6 rounded-3xl border border-white/15 bg-[#0C0618]/90 p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: Room Selection */}
            <div>
              <label className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                1. 選擇主題房型
              </label>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {ROOMS.map((room) => {
                  const active = room.id === selectedRoom.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => onSelectRoomId(room.id)}
                      className={`flex flex-col rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-white/60 bg-white/10'
                          : 'border-white/10 bg-black/30 hover:border-white/25'
                      }`}
                      style={
                        active ? { boxShadow: `0 0 20px -5px ${theme.glow}` } : undefined
                      }
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono text-[10px] text-slate-400">{room.code}</span>
                        {room.badge && (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                            style={{ backgroundColor: theme.primary }}
                          >
                            {room.badge}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-sm font-bold text-white">{room.name}</div>
                      <div className="mt-1 font-mono text-xs text-slate-300">
                        休息 NT${room.restPrice.toLocaleString()} / 過夜 NT$
                        {room.stayPrice.toLocaleString()}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Stay Type & Entry Mode */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                  2. 入住方案
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setStayType('rest')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-3 text-xs font-bold transition ${
                      stayType === 'rest'
                        ? 'border-white/50 bg-white/15 text-white'
                        : 'border-white/10 bg-black/30 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>休息 {selectedRoom.restHours}H</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStayType('stay')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-3 text-xs font-bold transition ${
                      stayType === 'stay'
                        ? 'border-white/50 bg-white/15 text-white'
                        : 'border-white/10 bg-black/30 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                    <span>過夜 12H</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                  3. 入場隱私模式
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEntryType('garage')}
                    className={`rounded-xl border py-3 text-xs font-bold transition ${
                      entryType === 'garage'
                        ? 'border-white/50 bg-white/15 text-white'
                        : 'border-white/10 bg-black/30 text-slate-400 hover:text-white'
                    }`}
                  >
                    獨立車庫直入
                  </button>
                  <button
                    type="button"
                    onClick={() => setEntryType('walk')}
                    className={`rounded-xl border py-3 text-xs font-bold transition ${
                      entryType === 'walk'
                        ? 'border-white/50 bg-white/15 text-white'
                        : 'border-white/10 bg-black/30 text-slate-400 hover:text-white'
                    }`}
                  >
                    步行密道入場
                  </button>
                </div>
              </div>
            </div>

            {/* Step 3: Date, Time & Alias */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  預計日期
                </label>
                <input
                  type="date"
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-white outline-none focus:border-white/45"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  預計到館時間
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-white outline-none focus:border-white/45"
                >
                  {['立即出發（30分內）', '20:00', '21:30', '22:30', '23:30', '00:30', '02:00'].map(
                    (t) => (
                      <option key={t} value={t} className="bg-[#0C0618]">
                        {t}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  匿名代號 / 車號後4碼
                </label>
                <input
                  type="text"
                  value={guestAlias}
                  onChange={(e) => setGuestAlias(e.target.value)}
                  placeholder="例：Mr.K / 8899"
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-white/45"
                />
              </div>
            </div>

            {/* Step 4: Addons */}
            <div>
              <label className="mb-2.5 block font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                4. 加購感官備品與飲品（可複選）
              </label>
              <div className="space-y-2">
                {ADDON_ITEMS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                        checked
                          ? 'border-white/45 bg-white/10'
                          : 'border-white/10 bg-black/25 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            checked ? 'border-transparent text-white' : 'border-white/25 bg-black/40'
                          }`}
                          style={checked ? { backgroundColor: theme.primary } : undefined}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-white sm:text-sm">
                              {addon.name}
                            </span>
                            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-300">
                              {addon.tag}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-slate-400">{addon.description}</p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-bold text-slate-200">
                        +NT${addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Custom Note */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                進房前預先準備需求（選填）
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="例：希望進房前先開啟水霧機＋調整成血紅燈光"
                className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 outline-none focus:border-white/45"
              />
            </div>
          </div>

          {/* Right: Live Receipt & Telegram Dispatch */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-white/15 bg-[#0C0618] p-6 sm:p-7 neon-border-glow">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="font-mono text-[11px] text-slate-400">BOOKING DISPATCH</div>
                  <h3 className="text-lg font-black text-white">預約明細與試算總計</h3>
                </div>
                <Sparkles className="h-5 w-5" style={{ color: theme.primary }} />
              </div>

              {/* Price Summary */}
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>
                    {selectedRoom.name}（{stayType === 'rest' ? '休息 3H' : '過夜 12H'}）
                  </span>
                  <span className="font-mono font-semibold text-white">
                    NT$ {basePrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>加購選物（{chosenAddonObjects.length} 項）</span>
                  <span className="font-mono">NT$ {addonsTotal.toLocaleString()}</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-white/10 pt-3">
                  <span className="text-sm font-bold text-white">預估總計</span>
                  <span
                    className="font-mono text-2xl font-black"
                    style={{ color: theme.primary }}
                  >
                    NT$ {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Message Preview Box */}
              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>TELEGRAM 預約密語預覽</span>
                  <span>即時更新</span>
                </div>
                <pre className="max-h-60 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/60 p-4 font-mono text-[11px] leading-relaxed text-slate-200">
                  {bookingMessage}
                </pre>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 py-3.5 text-sm font-bold text-white transition hover:bg-white/15"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">已複製預約明細到剪貼簿！</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>一鍵複製預約明細</span>
                    </>
                  )}
                </button>

                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white transition hover:brightness-110"
                  style={{
                    background: `linear-gradient(90deg, ${theme.primary}, ${theme.secondary})`,
                    boxShadow: `0 0 24px ${theme.glow}`,
                  }}
                >
                  <Send className="h-4 w-4" />
                  <span>開啟 Telegram 私訊下訂</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              </div>

              {/* Developer Reminder if still default placeholder */}
              {isDefaultPlaceholder && (
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 p-3 text-[11px] leading-relaxed text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                  <div>
                    目前連結為預設帳號 <code className="font-mono">@your_motel_tg</code>。上線前請至{' '}
                    <code className="font-mono">src/config/siteConfig.ts</code> 將{' '}
                    <code className="font-mono">telegramUsername</code> 改為你的真實 Telegram 帳號。
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
