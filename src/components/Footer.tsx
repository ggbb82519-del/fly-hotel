import { MapPin, Clock, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05020A] py-12 text-xs text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-black text-white">
            <Sparkles className="h-4 w-4 text-[#FF1E8A]" />
            <span>{SITE_CONFIG.brandName}</span>
            <span className="font-mono text-[11px] font-normal text-slate-500">
              // {SITE_CONFIG.brandEn}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-slate-500" />
            <span>{SITE_CONFIG.addressDisplay}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-slate-500" />
            <span>{SITE_CONFIG.serviceHours}</span>
          </div>
        </div>

        <div className="space-y-1 text-left md:text-right">
          <p className="text-slate-300">僅限年滿 18 歲以上成年人瀏覽與預約體驗。</p>
          <p className="text-slate-500">
            全館嚴禁任何違法物品；迷幻霧氣氛圍皆採合法天然草本精油與物理冷霧技術呈現。
          </p>
        </div>
      </div>
    </footer>
  );
}
