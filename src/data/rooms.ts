export type RoomCategory = 'all' | 'mist' | 'mirror' | 'fly' | 'kink' | 'vip';

export interface RoomItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: Exclude<RoomCategory, 'all'>;
  tierLabel: string;
  badge?: string;
  areaPing: string;
  restHours: number;
  restPrice: number;
  stayPrice: number;
  intensityLevel: 1 | 2 | 3 | 4 | 5;
  mistLevel: string;
  terpeneProfile: string;
  description: string;
  highlights: string[];
  equipment: string[];
  imagePath: string;
  placeholderFilename: string;
  gradientClass: string;
  accentHex: string;
}

export interface AddonItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tag: string;
}

export const ROOM_CATEGORIES: { id: RoomCategory; label: string }[] = [
  { id: 'all', label: '全館房型' },
  { id: 'mist', label: '420 迷霧' },
  { id: 'mirror', label: '鏡面水床' },
  { id: 'fly', label: '懸吊飛翔' },
  { id: 'kink', label: '赤紅調教' },
  { id: 'vip', label: '頂規派對' },
];

export const ROOMS: RoomItem[] = [
  {
    id: 'cloud-mist',
    code: '01 // 420 HAZE MIST',
    name: '420 雲霧初飛房',
    subtitle: '入門微醺飛行・七葉草霓虹光牆 × 超音波濃霧',
    category: 'mist',
    tierLabel: 'TIER 01 ・ 420 入門迷幻',
    badge: '420 主題',
    areaPing: '18 坪・獨立車庫',
    restHours: 3,
    restPrice: 1680,
    stayPrice: 3680,
    intensityLevel: 3,
    mistLevel: '雙孔 420 濃霧水煙機',
    terpeneProfile: 'OG 松木柑橘芳香調（合法天然植物精油，零 THC）',
    description:
      '以經典 420 Chill 文化為靈感打造。整面翠綠與紫紅交織的霓虹葉脈燈牆，進房自動釋放天然松木柑橘芳香濃霧，搭配慵懶深陷沙發與重低音共振床組，一進門就開始漂浮。',
    highlights: ['雙孔超音波濃霧機', '420 霓虹葉脈光牆', '重低音共振床組'],
    equipment: ['植物萜烯香氛霧化器', '雙人花灑玻璃浴間', '無線藍牙電音音響', '獨立車庫無接觸入場'],
    imagePath: './images/rooms/room-1.jpg',
    placeholderFilename: 'room-1.jpg',
    gradientClass: 'from-[#062419] via-[#2b1055] to-[#22ff88]/50',
    accentHex: '#22FF88',
  },
  {
    id: 'mirror-orbit',
    code: '02 // PURPLE MIRROR',
    name: '紫羅蘭鏡面水床房',
    subtitle: 'Purple Haze 光影・全景鏡頂 × 貼地冷霧流',
    category: 'mirror',
    tierLabel: 'TIER 02 ・ 視角衝擊',
    areaPing: '22 坪・獨立車庫',
    restHours: 3,
    restPrice: 2180,
    stayPrice: 4480,
    intensityLevel: 4,
    mistLevel: '床周貼地紫霧流',
    terpeneProfile: 'Purple Haze 紫羅蘭漿果舒緩香氛（純植物精油）',
    description:
      '彷彿漂浮在紫色雲海之上。貼地流動的冷霧包圍著 37°C 恆溫波動水床，抬頭就是整片防霧鏡面天花板。無論你在上面還是她在下面，紫綠交錯的霓虹倒影都將張力拉到最滿。',
    highlights: ['全景防霧鏡面天花板', '37°C 恆溫波動水床', 'Purple Haze 貼地冷霧'],
    equipment: ['多角度霓虹追光燈', '半開放情趣沙發', '4K 雙螢幕投影', '情趣消毒備品櫃'],
    imagePath: './images/rooms/room-2.jpg',
    placeholderFilename: 'room-2.jpg',
    gradientClass: 'from-[#120829] via-[#5a189a] to-[#00f5d4]/55',
    accentHex: '#00F5D4',
  },
  {
    id: 'zero-g-fly',
    code: '03 // ZERO-G FLY 420',
    name: '「我在上面飛」零重力懸吊套房',
    subtitle: '鎮館主打・電動飛翔吊椅 × 葉脈雷射光幕',
    category: 'fly',
    tierLabel: 'TIER 03 ・ 鎮館主打',
    badge: '鎮館招牌',
    areaPing: '28 坪・獨立雙車位',
    restHours: 3,
    restPrice: 2680,
    stayPrice: 5380,
    intensityLevel: 5,
    mistLevel: '高壓乾冰級舞台濃霧',
    terpeneProfile: 'Green Crack 佛手柑迷迭香提振調（純植物精油）',
    description:
      '完整體現「我在上面飛妳在下面吹」的終極空間！頂部配備工業級靜音電動升降飛翔吊椅，正下方為 360° 絲絨仰望軟墊舞台。啟動聲控七葉草雷射投影與舞台濃霧，在半空中徹底失重高飛。',
    highlights: ['電動升降飛翔吊椅', '360° 仰望絲絨舞台', '葉脈圖騰聲控雷射'],
    equipment: ['承重 250kg 靜音吊點', '四點安全束縛扣環', '雙人落地大鏡面', '獨立 420 芳香霧化系統'],
    imagePath: './images/rooms/room-3.jpg',
    placeholderFilename: 'room-3.jpg',
    gradientClass: 'from-[#1f0624] via-[#7209b7] to-[#ff1e8a]/80',
    accentHex: '#FF1E8A',
  },
  {
    id: 'crimson-kink',
    code: '04 // CRIMSON KUSH',
    name: '赤紅賽博調教密室',
    subtitle: '極致隱私隔音・X 型調教架與脈衝血紅霧氣',
    category: 'kink',
    tierLabel: 'TIER 04 ・ 暗黑調教',
    badge: '重度官能',
    areaPing: '26 坪・雙層氣密車庫',
    restHours: 3,
    restPrice: 2980,
    stayPrice: 5980,
    intensityLevel: 5,
    mistLevel: '暗紅聚光薄霧機',
    terpeneProfile: 'Northern Lights 廣藿香雪松沉醉調（純植物精油）',
    description:
      '全館隔音與抽風等級最高的密室空間。搭載錄音室級雙層氣密門、電動 X 型調教架與脈衝血紅激光燈，在濃密紅霧與金屬鍊條交織的氣場中盡情支配與臣服。',
    highlights: ['錄音室級雙層氣密隔音', '電動 X 型調教聖殿', '脈衝血紅激光矩陣'],
    equipment: ['UV 紫外線消毒道具櫃', '皮革調教長凳', '鎖鏈懸吊扣環組', '獨立負壓強力排風'],
    imagePath: './images/rooms/room-4.jpg',
    placeholderFilename: 'room-4.jpg',
    gradientClass: 'from-[#24030c] via-[#800f2f] to-[#ff2a4b]/75',
    accentHex: '#FF2A4B',
  },
  {
    id: 'cloud9-penthouse',
    code: '05 // CLOUD 420 VIP',
    name: '極樂高空頂樓派對套房',
    subtitle: '60 坪空中霧城・幻彩按摩池 × 420 Chill 吧台',
    category: 'vip',
    tierLabel: 'TIER 05 ・ 頂規旗艦',
    badge: 'VIP 旗艦',
    areaPing: '60 坪・專屬車梯直達',
    restHours: 3,
    restPrice: 3980,
    stayPrice: 7980,
    intensityLevel: 5,
    mistLevel: '全自動舞台級霧氣雷射秀',
    terpeneProfile: 'Blue Dream 藍莓鼠尾草微醺調（純植物精油）',
    description:
      '車庫直達頂樓的秘密空中聖殿。集結電動飛翔吊椅、鏡面水床、8 人份幻彩按摩浴池、電音 DJ 控台與專屬懶骨頭 Chill 沙發區，點亮 420 巨型霓虹燈牆，整座城市夜空都是你們的派對現場。',
    highlights: ['雙人／多人幻彩按摩浴池', '飛翔吊椅＋鏡面水床雙配', '車庫專屬電梯直達房門'],
    equipment: ['Pioneer 級電音派對音響', '全自動舞台霧氣雷射', 'Chill 零食冰桶吧台', '雙套衛浴與獨立休息室'],
    imagePath: './images/rooms/room-5.jpg',
    placeholderFilename: 'room-5.jpg',
    gradientClass: 'from-[#061f1a] via-[#480ca8] to-[#22ff88]/60',
    accentHex: '#22FF88',
  },
];

export const ADDON_ITEMS: AddonItem[] = [
  {
    id: 'aroma-mist',
    name: '420 植物萜烯芳香水霧組（合法純天然精油）',
    description: '含 OG 松木、檸檬佛手柑與白鼠尾草調性（零 THC 成分），注入房內水霧機瞬間營造草本森林氛圍',
    price: 380,
    tag: '420 氛圍',
  },
  {
    id: 'munchies-box',
    name: '「飛高高不餓」午夜嘴饞補給盤',
    description: '現烤布朗尼（無特殊成分純巧克力）、鹽味脆片、冰鎮芒果鳳梨氣泡飲 2 杯',
    price: 420,
    tag: '嘴饞必點',
  },
  {
    id: 'neon-kit',
    name: '霓虹夜光挑逗探索盒',
    description: '含遮光眼罩、絲絨手腳束縛帶、夜光羽毛棒與潤滑小樣（全新密封）',
    price: 680,
    tag: '情趣道具',
  },
  {
    id: 'swing-care',
    name: '懸吊飛翔專屬保護墊與保養組',
    description: '加厚記憶絲絨護腰墊＋溫感水溶性潤滑液＋濕紙巾補給',
    price: 450,
    tag: '飛翔必備',
  },
  {
    id: 'extend-hour',
    name: '極致隱私延時 +1 小時保留',
    description: '休息時段延長至 4 小時（依當日實際房況由 Telegram 專員優先確認）',
    price: 600,
    tag: '時段加碼',
  },
];
