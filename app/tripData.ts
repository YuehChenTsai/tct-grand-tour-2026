export type Stop = {
  time: string;
  title: string;
  summary: string;
  detail?: string;
  kind: "start" | "drive" | "fuel" | "food" | "view" | "stay" | "deadline";
  address?: string;
  phone?: string;
  mapsQuery?: string;
  sourceNote?: string;
};

export type DayPlan = {
  id: 1 | 2 | 3 | 4;
  short: string;
  date: string;
  lodging: string;
  route: string;
  subtitle: string;
  km: number;
  pdfKm: number;
  markdownKm: number;
  start: string;
  finish: string;
  accent: string;
  map: string;
  deadline?: string;
  weatherPlace: string;
  stops: Stop[];
  waypoints: { label: string; note: string; query?: string; includeInDirections?: boolean }[];
  cautions: string[];
  moon?: { title: string; note: string; query: string }[];
};

export const officialLinks = [
  {
    title: "公路局・省道路況",
    label: "公路局 168",
    note: "省道封閉、施工與災情通阻",
    freshness: "即時資料入口",
    href: "https://168.thb.gov.tw/",
  },
  {
    title: "高速公路局・國道路況",
    label: "1968",
    note: "國道路況、壅塞與替代道路",
    freshness: "即時資料入口",
    href: "https://1968.freeway.gov.tw/",
  },
  {
    title: "中央氣象署",
    label: "氣象署天氣",
    note: "逐時天氣、豪雨與颱風資訊",
    freshness: "即時資料入口",
    href: "https://www.cwa.gov.tw/",
  },
] as const;

export const fuelStops = [
  {
    day: "D1",
    title: "台灣中油 恆春站",
    hours: "07:00–21:00",
    address: "屏東縣恆春鎮省北路 7 號",
    phone: "08-8892635",
    query: "台灣中油 恆春站 省北路7號",
    source: "旅程 PDF；出發前請再確認營業時間",
  },
  {
    day: "D1",
    title: "台灣中油 甲仙站",
    hours: "07:00–19:00",
    address: "高雄市甲仙區新興路 55 號",
    phone: "07-6751555",
    query: "台灣中油 甲仙站",
    source: "中油現行站點資料",
  },
  {
    day: "D2",
    title: "台灣中油 阿里山新站",
    hours: "08:00–17:00",
    address: "嘉義縣阿里山鄉南阿里山 55-5 號",
    phone: "05-2679058",
    query: "台灣中油 阿里山新站",
    source: "中油現行站點資料；時間與原 PDF 不同",
  },
  {
    day: "D2",
    title: "台灣中油 埔里巨達站",
    hours: "24 小時",
    address: "南投縣埔里鎮中山路四段 172 號",
    phone: "049-2915155",
    query: "台灣中油 埔里巨達站",
    source: "旅程 PDF；出發前請再確認營業時間",
  },
  {
    day: "D3",
    title: "台灣中油 梨山站",
    hours: "07:00–18:00",
    address: "臺中市和平區梨山里中正路 224 號",
    phone: "04-25981393",
    query: "台灣中油 梨山站",
    source: "中油現行站點資料；已修正文字版舊資料",
  },
  {
    day: "D4",
    title: "台灣中油 巴陵站",
    hours: "08:00–16:30",
    address: "桃園市復興區復興路九段 100 號",
    phone: "03-3912930",
    query: "台灣中油 巴陵站",
    source: "中油現行站點資料；已修正文字版舊資料",
  },
  {
    day: "D4",
    title: "台灣中油 三峽大埔站",
    hours: "07:00–23:00",
    address: "新北市三峽區中正路二段 165 號",
    phone: "02-26710050",
    query: "台灣中油 三峽大埔站",
    source: "旅程 PDF；出發前請再確認營業時間",
  },
] as const;

export const policeStops = [
  { day: "D1", title: "楓港派出所", area: "屏東", query: "屏東 楓港派出所" },
  { day: "D1", title: "三地門派出所", area: "屏東", query: "屏東 三地門派出所" },
  { day: "D2", title: "公田派出所", area: "嘉義", query: "嘉義 公田派出所" },
  { day: "D2", title: "信義派出所", area: "南投", query: "南投 信義派出所" },
  { day: "D3", title: "翠峰派出所", area: "南投", query: "南投 翠峰派出所" },
  { day: "D3", title: "勝光派出所", area: "臺中", query: "臺中 勝光派出所" },
  { day: "D3", title: "四季派出所", area: "宜蘭", query: "宜蘭 四季派出所" },
  { day: "D4", title: "巴陵派出所", area: "桃園", query: "桃園 巴陵派出所" },
] as const;

export const stampStops = [
  { day: "起點", title: "鵝鑾鼻燈塔遊客中心紀念章" },
  { day: "D1", title: "楓港派出所／萬金聖母聖殿紀念章" },
  { day: "D1", title: "那瑪夏區公所／部落文化章" },
  { day: "D2", title: "達邦部落／阿里山火車站紀念章" },
  { day: "D2", title: "塔塔加排雲登山服務中心（2,610m 特製章）" },
  { day: "D3", title: "合歡山國家森林遊樂區（3,150m 高山章）" },
  { day: "D3", title: "梨山賓館／梨山遊客中心紀念章" },
  { day: "D4", title: "北橫拉拉山遊客中心／巴陵大橋特製章" },
  { day: "D4", title: "冷水坑遊客中心／小油坑紀念章" },
  { day: "終點", title: "富貴角燈塔遊客手冊紀念章" },
] as const;

export const days: DayPlan[] = [
  {
    id: 1,
    short: "南境入山",
    date: "9/25・週五",
    lodging: "那瑪夏／甲仙民宿",
    route: "鵝鑾鼻 → 那瑪夏",
    subtitle: "從台灣最南端沿山線進入布農部落",
    km: 195,
    pdfKm: 250,
    markdownKm: 185,
    start: "08:30",
    finish: "19:00",
    accent: "#df7b52",
    map: "/route-d1.png",
    weatherPlace: "那瑪夏區",
    stops: [
      {
        time: "08:30",
        title: "鵝鑾鼻燈塔・出發",
        summary: "集合、合照、里程歸零，確認油量與胎壓。",
        detail: "建議先蓋起點紀念章。離開前由副駕確認四日導航、紙本聯絡資料與車上飲水。",
        kind: "start",
        mapsQuery: "鵝鑾鼻燈塔",
      },
      {
        time: "09:00",
        title: "中油恆春站・加滿",
        summary: "進入山區前的第一個固定補給點。",
        detail: "營業 07:00–21:00；電話 08-8892635。",
        kind: "fuel",
        address: "屏東縣恆春鎮省北路 7 號",
        phone: "08-8892635",
        mapsQuery: "台灣中油 恆春站 省北路7號",
        sourceNote: "旅程 PDF；出發前再確認",
      },
      {
        time: "10:30",
        title: "縣道 185 沿山公路",
        summary: "楓港轉北，經萬巒、萬金與三地門山麓。",
        detail: "長途山線開始。駕駛不追時間，遇慢車保留安全距離；可視體力在萬金聖母聖殿短停蓋章。",
        kind: "drive",
        mapsQuery: "萬金聖母聖殿",
      },
      {
        time: "12:30",
        title: "水門／瑪家・午餐",
        summary: "安排 60–90 分鐘休息，補充飲水與行動糧。",
        detail: "午後進入較長山路，午餐避免過量；副駕同步查看 168 省道路況。",
        kind: "food",
        mapsQuery: "屏東 水門 午餐",
      },
      {
        time: "14:00",
        title: "瑪家 → 六龜 → 台 29",
        summary: "由山麓轉入高雄內山，留意午後落石與局部施工。",
        detail: "接近那瑪夏前訊號可能不穩。若遇豪雨或道路封閉，依現場管制折返，不進入青山巷等非主線道路。",
        kind: "drive",
        mapsQuery: "台29線 甲仙",
      },
      {
        time: "16:30",
        title: "中油甲仙站・關鍵補油",
        summary: "務必在 19:00 前抵達；進山前補滿。",
        detail: "營業 07:00–19:00；電話 07-6751555。",
        kind: "fuel",
        address: "高雄市甲仙區新興路 55 號",
        phone: "07-6751555",
        mapsQuery: "台灣中油 甲仙站",
        sourceNote: "中油現行站點資料",
      },
      {
        time: "17:00",
        title: "甲仙老街・提早晚餐",
        summary: "在進入那瑪夏前完成用餐與最後補給。",
        detail: "可購買隔日清晨早餐與飲水；那瑪夏夜間餐飲選擇有限。",
        kind: "food",
        mapsQuery: "甲仙老街",
      },
      {
        time: "19:00",
        title: "那瑪夏・住宿",
        summary: "抵達後保暖休息，準備隔日 05:30 出發。",
        detail: "山區溫差大。入住後確認隔日台 21／阿里山與塔塔加通阻，鬧鐘與行李前一晚就定位。",
        kind: "stay",
        mapsQuery: "那瑪夏 住宿",
      },
    ],
    waypoints: [
      { label: "鵝鑾鼻燈塔", note: "最南端起點・紀念章", query: "鵝鑾鼻燈塔" },
      { label: "萬金聖母聖殿", note: "短停與紀念章", query: "萬金聖母聖殿" },
      { label: "水門／瑪家", note: "午餐與休息", query: "屏東 水門" },
      { label: "中油甲仙站", note: "19:00 前完成補油", query: "台灣中油 甲仙站" },
      { label: "那瑪夏住宿", note: "山區保暖・早睡", query: "那瑪夏 住宿" },
    ],
    cautions: [
      "台 29 山區午後可能有落石、濃霧或施工管制；先查 168。",
      "青山巷不是本行程主線；路窄、落石風險高，不因導航改道進入。",
      "甲仙是進入那瑪夏前最重要的加油與晚餐節點。",
    ],
  },
  {
    id: 2,
    short: "阿里山越嶺",
    date: "9/26・週六",
    lodging: "清境農場民宿",
    route: "那瑪夏 → 清境",
    subtitle: "阿里山、塔塔加、埔里，一天橫跨高山稜線",
    km: 240,
    pdfKm: 296,
    markdownKm: 210,
    start: "05:30",
    finish: "20:00",
    accent: "#d9a441",
    map: "/route-d2.png",
    deadline: "14:00 前進入塔塔加路段；台 21 部分路段 17:30 後管制",
    weatherPlace: "阿里山鄉",
    stops: [
      {
        time: "05:30",
        title: "那瑪夏・準時出發",
        summary: "全程最長的一天，早餐與行李須前晚完成。",
        detail: "出發即檢查油量、煞車、胎壓與暈車藥。勿為抄近路駛入青山巷。",
        kind: "start",
        mapsQuery: "那瑪夏區公所",
      },
      {
        time: "07:00",
        title: "達邦／特富野山區",
        summary: "經達娜伊谷周邊接阿里山公路，彎多路窄。",
        detail: "部落道路尊重居民與現場指示，不任意停車。若前一日豪雨，先確認聯外道路通行狀況。",
        kind: "drive",
        mapsQuery: "達邦部落",
      },
      {
        time: "08:30",
        title: "中油阿里山新站・補滿",
        summary: "現行官方營業時間 08:00–17:00。",
        detail: "電話 05-2679058。原 PDF 記載時間較長，本網站已依中油現行站點資料修正。",
        kind: "fuel",
        address: "嘉義縣阿里山鄉南阿里山 55-5 號",
        phone: "05-2679058",
        mapsQuery: "台灣中油 阿里山新站",
        sourceNote: "中油現行站點資料",
      },
      {
        time: "12:00",
        title: "阿里山／塔塔加・午餐",
        summary: "簡單用餐、補水，預留天候與管制緩衝。",
        detail: "可在排雲登山服務中心詢問路況並蓋 2,610m 特製章。高海拔不要奔跑，若不適立即下降。",
        kind: "food",
        mapsQuery: "排雲登山服務中心",
      },
      {
        time: "14:00",
        title: "塔塔加・管制前通過",
        summary: "本日硬性時間點，不能用後段趕路補救。",
        detail: "遇封閉或現場管制，以公路單位與警察指示為準。下坡採低檔引擎煞車，避免長時間踩住煞車。",
        kind: "deadline",
        mapsQuery: "塔塔加遊客中心",
      },
      {
        time: "17:30",
        title: "抵達埔里・平安下山",
        summary: "離開高山路段，先完整休息並確認全員狀態。",
        detail: "若進度延誤，先通知清境住宿方；疲勞就延長休息，不壓縮安全距離。",
        kind: "drive",
        mapsQuery: "埔里市區",
      },
      {
        time: "18:00",
        title: "埔里市區・晚餐",
        summary: "用餐並補充隔日用品，為 D3 高山段保留體力。",
        detail: "選擇可快速停車的餐廳，避免讓駕駛在晚間行程前過度疲勞。",
        kind: "food",
        mapsQuery: "埔里市區",
      },
      {
        time: "19:15",
        title: "中油埔里巨達站・補油",
        summary: "24 小時站，為合歡山與梨山段準備。",
        detail: "電話 049-2915155；依 PDF 規劃，出發前仍請再確認。",
        kind: "fuel",
        address: "南投縣埔里鎮中山路四段 172 號",
        phone: "049-2915155",
        mapsQuery: "台灣中油 埔里巨達站",
        sourceNote: "旅程 PDF；出發前再確認",
      },
      {
        time: "20:00",
        title: "清境・住宿",
        summary: "海拔約 1,700–2,000m，保暖、補水、避免飲酒。",
        detail: "可視精神與天候就近賞月；不要為夜景駛入不熟悉的小路。隔日 06:15 出發。",
        kind: "stay",
        mapsQuery: "清境農場 住宿",
      },
    ],
    waypoints: [
      { label: "那瑪夏", note: "05:30 出發", query: "那瑪夏區公所" },
      { label: "達邦部落", note: "山區聯絡道路", query: "達邦部落" },
      { label: "中油阿里山新站", note: "08:00–17:00", query: "台灣中油 阿里山新站" },
      { label: "中埔遊客中心", note: "PDF 原始路點・不納入主線導航", query: "中埔遊客中心", includeInDirections: false },
      { label: "阿里山遊樂區", note: "PDF 原始導航點", query: "阿里山國家森林遊樂區" },
      { label: "塔塔加遊客中心", note: "午餐、蓋章、查管制", query: "塔塔加遊客中心" },
      { label: "埔里巨達站", note: "24 小時補油", query: "台灣中油 埔里巨達站" },
      { label: "清境住宿", note: "高山保暖", query: "清境農場 住宿" },
    ],
    cautions: [
      "台 21 塔塔加路段有夜間封閉風險；14:00 前進入、17:30 前通過是本日核心。",
      "青山巷風險高，不採導航建議的非主線捷徑。",
      "海拔快速上升，若頭痛、噁心或呼吸不適，停止上升並儘快下降。",
    ],
    moon: [
      { title: "博望新村", note: "約 2,042m，聚落周邊找安全停車點", query: "清境 博望新村" },
      { title: "清境高空觀景步道入口", note: "視野開闊，依現場開放與照明為準", query: "清境高空觀景步道" },
      { title: "高海拔便利商店周邊露台", note: "以公共區域為主，不進入私人場域", query: "清境 最高 7-ELEVEN" },
    ],
  },
  {
    id: 3,
    short: "武嶺下蘭陽",
    date: "9/27・週日",
    lodging: "宜蘭三星鄉民宿",
    route: "清境 → 三星",
    subtitle: "登上武嶺 3,275m，再循台 7 甲下到蘭陽平原",
    km: 156,
    pdfKm: 180,
    markdownKm: 150,
    start: "06:15",
    finish: "18:00",
    accent: "#4d9586",
    map: "/route-d3.png",
    weatherPlace: "合歡山",
    stops: [
      {
        time: "06:15",
        title: "清境・出發",
        summary: "穿保暖層，確認煞車與油量。",
        detail: "武嶺停車容量有限，遇壅塞不在路肩違停。副駕先查看合歡山即時天氣與 168。",
        kind: "start",
        mapsQuery: "清境農場",
      },
      {
        time: "07:00",
        title: "武嶺・3,275m",
        summary: "全程最高點；短停合照，不久留、不奔跑。",
        detail: "清晨可能低溫、強風或結霜。任何乘員出現明顯高山不適，立刻往低海拔移動。",
        kind: "view",
        mapsQuery: "武嶺停車場",
      },
      {
        time: "08:00",
        title: "大禹嶺・下坡轉折",
        summary: "進入長下坡與落石路段，避免縣道 89／力行產業道路。",
        detail: "只走規劃主線。低檔控制車速，連續煞車若有異味或腳感改變，立即找安全處停車降溫。",
        kind: "drive",
        mapsQuery: "大禹嶺",
      },
      {
        time: "12:00",
        title: "梨山・午餐",
        summary: "休息、補水，可至梨山遊客中心蓋章。",
        detail: "檢查後續台 7 甲通阻；山區施工與落石管制可能拉長行車時間。",
        kind: "food",
        mapsQuery: "梨山遊客中心",
      },
      {
        time: "13:30",
        title: "中油梨山站・補滿",
        summary: "現行官方營業 07:00–18:00。",
        detail: "電話 04-25981393。本網站已依中油現行站點資料修正文字版舊地址與電話。",
        kind: "fuel",
        address: "臺中市和平區梨山里中正路 224 號",
        phone: "04-25981393",
        mapsQuery: "台灣中油 梨山站",
        sourceNote: "中油現行站點資料",
      },
      {
        time: "14:00",
        title: "台 7 甲・南山／四季",
        summary: "長距離山路下坡，留意果菜車、彎道與局部起霧。",
        detail: "至少每 60–90 分鐘休息。道路若有落石或搶修，停在安全位置等待，不跟車鑽過管制。",
        kind: "drive",
        mapsQuery: "台7甲 四季 南山",
      },
      {
        time: "16:30",
        title: "三星・入住民宿",
        summary: "完成高山段後先休息、整理車況。",
        detail: "確認隔日北橫與陽明山路況；若車輛煞車或輪胎有異狀，當晚處理，不帶到隔天。",
        kind: "stay",
        mapsQuery: "宜蘭 三星 民宿",
      },
      {
        time: "18:00",
        title: "三星蔥料理・晚餐",
        summary: "補充體力，隔日 08:00 再出發。",
        detail: "選擇步行或短程移動可達的餐廳，讓駕駛充分休息。",
        kind: "food",
        mapsQuery: "三星蔥 料理",
      },
    ],
    waypoints: [
      { label: "清境", note: "06:15 出發", query: "清境農場" },
      { label: "武嶺", note: "3,275m 全程最高點", query: "武嶺停車場" },
      { label: "大禹嶺", note: "避開縣道 89", query: "大禹嶺" },
      { label: "梨山遊客中心", note: "午餐與紀念章", query: "梨山遊客中心" },
      { label: "中油梨山站", note: "07:00–18:00", query: "台灣中油 梨山站" },
      { label: "三星民宿", note: "入住、車況確認", query: "宜蘭 三星 民宿" },
    ],
    cautions: [
      "縣道 89／力行產業道路路況複雜，不列為本行程替代道路。",
      "武嶺清晨可能低溫、濃霧、強風或結霜；停留時間要短。",
      "長下坡全程以低檔與引擎煞車控制，不連續踩住腳煞車。",
    ],
  },
  {
    id: 4,
    short: "北橫抵極北",
    date: "9/28・週一",
    lodging: "溫暖的家",
    route: "三星 → 富貴角",
    subtitle: "北橫、三峽、陽明山，完成最南到最北",
    km: 186,
    pdfKm: 220,
    markdownKm: 200,
    start: "08:00",
    finish: "19:00",
    accent: "#5578a8",
    map: "/route-d4.png",
    weatherPlace: "陽明山",
    stops: [
      {
        time: "08:00",
        title: "三星・出發",
        summary: "確認北橫台 7 通阻、巴陵油站營業與陽明山交通。",
        detail: "D4 仍有長山路，不因最後一天鬆懈。油量不足時先在宜蘭平地補滿。",
        kind: "start",
        mapsQuery: "三星鄉公所",
      },
      {
        time: "10:30",
        title: "中油巴陵站・關鍵補油",
        summary: "現行官方營業 08:00–16:30，山區站不可壓線。",
        detail: "電話 03-3912930。本網站已依中油現行站點資料修正舊地址與營業時間。",
        kind: "fuel",
        address: "桃園市復興區復興路九段 100 號",
        phone: "03-3912930",
        mapsQuery: "台灣中油 巴陵站",
        sourceNote: "中油現行站點資料",
      },
      {
        time: "11:00",
        title: "巴陵大橋／拉拉山入口",
        summary: "北橫地標短停；視進度前往遊客中心蓋章。",
        detail: "停車以合法停車區為限，不在橋面或彎道臨停。北橫有施工或災後管制時依 168 與現場指示。",
        kind: "view",
        mapsQuery: "巴陵大橋",
      },
      {
        time: "12:30",
        title: "三峽老街・午餐",
        summary: "離開北橫後完整休息，避開過量用餐。",
        detail: "假日停車與人潮多，預留找停車位時間；若行程延誤，午餐可改為外帶。",
        kind: "food",
        mapsQuery: "三峽老街",
      },
      {
        time: "14:15",
        title: "中油三峽大埔站・最後補油",
        summary: "營業 07:00–23:00，進台北山區前補足。",
        detail: "電話 02-26710050；依 PDF 規劃，出發前仍請再確認。",
        kind: "fuel",
        address: "新北市三峽區中正路二段 165 號",
        phone: "02-26710050",
        mapsQuery: "台灣中油 三峽大埔站",
        sourceNote: "旅程 PDF；出發前再確認",
      },
      {
        time: "16:30",
        title: "陽明山・小油坑",
        summary: "由北投行義路／泉源路或 101 甲巴拉卡線銜接，避開陽德大道。",
        detail: "陽德大道假日可能管制。上山前查看天氣、停車與現場交通；起霧時降低車速並開啟頭燈。",
        kind: "view",
        mapsQuery: "小油坑遊客服務站",
      },
      {
        time: "18:30",
        title: "富貴角燈塔・完成縱走",
        summary: "抵達台灣本島最北端，合照並完成終點紀念章。",
        detail: "留意遊客中心與步道開放時間。若天色或天候不佳，以安全抵達停車區為完成標準。",
        kind: "view",
        mapsQuery: "富貴角燈塔",
      },
      {
        time: "19:00",
        title: "北海岸・慶功晚餐",
        summary: "金山、石門或北海岸順路用餐。",
        detail: "駕駛不飲酒；晚餐後仍需返程，保留最後一段精神與體力。",
        kind: "food",
        mapsQuery: "石門 北海岸 晚餐",
      },
    ],
    waypoints: [
      { label: "三星", note: "08:00 出發", query: "三星鄉公所" },
      { label: "巴陵大橋", note: "北橫地標", query: "巴陵大橋" },
      { label: "三峽老街", note: "午餐與休息", query: "三峽老街" },
      { label: "北投行義路", note: "避開陽德大道", query: "北投 行義路" },
      { label: "小油坑", note: "視天候短停、蓋章", query: "小油坑遊客服務站" },
      { label: "富貴角燈塔", note: "最北端終點", query: "富貴角燈塔" },
    ],
    cautions: [
      "北橫台 7 常受施工與天候影響，出發前及巴陵前再次查 168。",
      "陽德大道可能有假日交通管制；依規劃走行義路／泉源路或巴拉卡線。",
      "北海岸入夜後風強、能見度變化快；終點合照不能凌駕於行車安全。",
    ],
  },
];

export const safetyChecklist = [
  "輪胎胎壓、胎紋與備胎工具",
  "機油、冷卻液、煞車油與雨刷水",
  "煞車腳感正常、下坡低檔操作熟悉",
  "駕照、行照、保險與道路救援電話",
  "每人飲水、行動糧、常備藥與暈車藥",
  "保暖層、雨具、防曬與離線紙本聯絡資料",
  "充電線、車充、行動電源與手機支架",
  "每日住宿、加油與管制節點由副駕再確認",
] as const;

export const criticalRisks = [
  {
    level: "最高優先",
    title: "塔塔加夜間管制",
    note: "D2 以 14:00 前進入、17:30 前通過為目標；封閉時不闖管制。",
    freshness: "計畫資料",
  },
  {
    level: "禁止改道",
    title: "縣道 89／力行產業道路",
    note: "D3 不把它當捷徑或替代道路；只走規劃主線。",
    freshness: "計畫資料",
  },
  {
    level: "導航陷阱",
    title: "那瑪夏青山巷",
    note: "路窄且有落石風險，不因導航建議離開主線。",
    freshness: "計畫資料",
  },
  {
    level: "交通管制",
    title: "陽德大道",
    note: "D4 優先走行義路／泉源路或 101 甲巴拉卡線。",
    freshness: "計畫資料",
  },
] as const;

export const pdfCoverage = [
  {
    page: 1,
    title: "旅程總覽與四日速查",
    scope: "總里程、最高點、管制時間、每日起訖、出發、PDF 里程、住宿、補給與提醒",
  },
  {
    page: 2,
    title: "D1、D2 完整時間軸",
    scope: "D1 六個計畫節點、D2 八個計畫節點，以及三個清境賞月備選",
  },
  {
    page: 3,
    title: "D3、D4 完整時間軸",
    scope: "D3 六個計畫節點與 D4 七個計畫節點，並保留修正後的現行補給資料",
  },
  {
    page: 4,
    title: "導航、救援與紀念章",
    scope: "四日導航樞紐、八處派出所與十個紀念章項目",
  },
] as const;

export const tripFacts = {
  primaryKm: 777,
  pdfKm: 946,
  markdownKm: 745,
  highest: "武嶺 3,275m",
  nights: "4 天 3 夜",
  start: "鵝鑾鼻燈塔",
  end: "富貴角燈塔",
} as const;

export function mapsSearch(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsDirections(day: DayPlan) {
  const navigable = day.waypoints.filter((item) => item.includeInDirections !== false);
  const origin = navigable[0]?.query ?? navigable[0]?.label ?? day.route.split(" → ")[0];
  const destination = navigable.at(-1)?.query ?? navigable.at(-1)?.label ?? day.route.split(" → ")[1];
  const middle = navigable.slice(1, -1).map((item) => item.query ?? item.label).join("|");
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving${middle ? `&waypoints=${encodeURIComponent(middle)}` : ""}`;
}
