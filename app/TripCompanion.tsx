"use client";

import {
  ArrowSquareOut,
  CalendarDots,
  CarProfile,
  Check,
  CheckCircle,
  Compass,
  GasPump,
  Info,
  MapTrifold,
  Mountains,
  NavigationArrow,
  Phone,
  RoadHorizon,
  ShieldCheck,
  Warning,
} from "@phosphor-icons/react";
import { useEffect, useMemo, useState } from "react";

type DayId = "D1" | "D2" | "D3" | "D4";
type ViewId = "journey" | "route" | "safety";

type DayPlan = {
  id: DayId;
  date: string;
  title: string;
  route: string;
  km: number;
  start: string;
  sleep: string;
  color: string;
  summary: string;
  alert: string;
  timeline: Array<{ time: string; title: string; note: string }>;
  waypoints: string[];
  mapsUrl: string;
};

const DAYS: DayPlan[] = [
  {
    id: "D1",
    date: "9/25 週五",
    title: "沿山入境",
    route: "鵝鑾鼻 → 甲仙",
    km: 164,
    start: "08:30",
    sleep: "甲仙／那瑪夏",
    color: "var(--d1)",
    summary: "沿縣 185 避開國道車潮，在入山前完成最後一次完整補給。",
    alert: "中油甲仙站 19:00 關站，抵達後不論油量都先加滿。",
    timeline: [
      { time: "08:30", title: "鵝鑾鼻燈塔", note: "起點合照，沿台 26 北上" },
      { time: "10:30", title: "進入縣 185", note: "避開台 1 與國 3 末端車流" },
      { time: "12:30", title: "內埔水門午餐", note: "最後大型補給點" },
      { time: "16:30", title: "中油甲仙站", note: "加滿油，確認隔日物資" },
      { time: "17:30", title: "甲仙晚餐", note: "餐後前往住宿點" },
    ],
    waypoints: ["鵝鑾鼻燈塔", "萬金聖母聖殿", "內埔水門郵局", "中油甲仙站"],
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&origin=鵝鑾鼻燈塔&destination=中油甲仙站&waypoints=萬金聖母聖殿%7C內埔水門郵局&travelmode=driving",
  },
  {
    id: "D2",
    date: "9/26 週六",
    title: "越過分水嶺",
    route: "甲仙 → 塔塔加",
    km: 132,
    start: "05:30",
    sleep: "清境",
    color: "var(--d2)",
    summary: "海拔一路上升，提早穿越塔塔加，再由埔里轉進清境休息。",
    alert: "14:00 前進入塔塔加區間。雨霧時放棄青山巷，改走較穩定主線。",
    timeline: [
      { time: "05:30", title: "那瑪夏出發", note: "先確認霧況與路面" },
      { time: "08:00", title: "達娜伊谷", note: "短停整隊，不拉長停留" },
      { time: "10:00", title: "阿里山新站", note: "防禦性加油" },
      { time: "14:00", title: "通過塔塔加", note: "今日硬性時間線" },
      { time: "17:00", title: "埔里補給", note: "晚餐物資與 24H 加油" },
    ],
    waypoints: ["中油甲仙站", "那瑪夏國中", "達娜伊谷", "塔塔加遊客中心"],
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&origin=中油甲仙站&destination=塔塔加遊客中心&waypoints=高雄市立那瑪夏國民中學%7C達娜伊谷&travelmode=driving",
  },
  {
    id: "D3",
    date: "9/27 週日",
    title: "越嶺至蘭陽",
    route: "塔塔加 → 三星",
    km: 294,
    start: "06:15",
    sleep: "宜蘭三星",
    color: "var(--d3)",
    summary: "KMZ 第三段貫穿中央山區。實際日程由清境出發，經武嶺、梨山下切三星。",
    alert: "07:30 前通過武嶺。長下坡以引擎煞車控制速度，避免煞車熱衰退。",
    timeline: [
      { time: "06:15", title: "清境出發", note: "利用晨間低溫與低車流" },
      { time: "07:15", title: "武嶺通過", note: "不停留或只短停整隊" },
      { time: "11:30", title: "中油梨山站", note: "18:00 關站，務必補滿" },
      { time: "13:00", title: "南山／棲蘭", note: "連續下坡，降低煞車負荷" },
      { time: "16:30", title: "抵達三星", note: "晚餐與車況檢查" },
    ],
    waypoints: ["塔塔加遊客中心", "合歡山管理站", "梨山賓館", "中油三星站"],
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&origin=清境農場&destination=中油三星站&waypoints=合歡山管理站%7C梨山賓館&travelmode=driving",
  },
  {
    id: "D4",
    date: "9/28 週一",
    title: "抵達台灣之北",
    route: "三星 → 富貴角",
    km: 186,
    start: "08:00",
    sleep: "回家",
    color: "var(--d4)",
    summary: "沿北橫向西，再由三峽、行義路與小油坑接上北海岸終點。",
    alert: "巴陵站是北橫關鍵補給點，16:00 關站。午後避開仰德大道管制。",
    timeline: [
      { time: "08:00", title: "三星出發", note: "轉台 7 線向西" },
      { time: "10:30", title: "中油巴陵站", note: "北橫唯一關鍵加油點" },
      { time: "13:30", title: "三峽整隊", note: "確認北市即時交通" },
      { time: "16:00", title: "改走行義路", note: "避開仰德大道管制" },
      { time: "18:00", title: "富貴角燈塔", note: "完成縱走與終點合照" },
    ],
    waypoints: ["中油三星站", "巴陵大橋", "三峽老街", "北投行義路", "小油坑橋", "富貴角燈塔"],
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&origin=中油三星站&destination=富貴角燈塔&waypoints=巴陵大橋%7C三峽老街%7C北投行義路%7C小油坑橋&travelmode=driving",
  },
];

const FUEL_STATIONS = [
  { day: "D1", name: "中油甲仙站", hours: "至 19:00", phone: "076751555" },
  { day: "D2", name: "中油阿里山新站", hours: "07:00 - 21:00", phone: "052679058" },
  { day: "D3", name: "中油梨山站", hours: "至 18:00", phone: "0425989531" },
  { day: "D4", name: "中油巴陵站", hours: "08:00 - 16:00", phone: "033912154" },
];

const SAFETY_ITEMS = [
  { id: "fuel", label: "油量低於 1/2，遇指定站點就加滿" },
  { id: "offline", label: "下載離線地圖與 KMZ，截圖住宿資訊" },
  { id: "vehicle", label: "檢查胎壓、冷卻液、機油與煞車" },
  { id: "weather", label: "出發前確認公路管制與山區天氣" },
  { id: "gear", label: "備妥飲水、保暖層、行動電源與現金" },
];

const NAV_ITEMS: Array<{
  id: ViewId;
  label: string;
  icon: typeof CalendarDots;
}> = [
  { id: "journey", label: "旅程", icon: CalendarDots },
  { id: "route", label: "路線", icon: RoadHorizon },
  { id: "safety", label: "安全", icon: ShieldCheck },
];

function DayTabs({ activeDay, onChange }: { activeDay: DayId; onChange: (day: DayId) => void }) {
  return (
    <div className="day-tabs" role="tablist" aria-label="選擇行程天數">
      {DAYS.map((day) => (
        <button
          className={activeDay === day.id ? "day-tab is-active" : "day-tab"}
          key={day.id}
          onClick={() => onChange(day.id)}
          role="tab"
          aria-selected={activeDay === day.id}
          style={{ "--day-color": day.color } as React.CSSProperties}
        >
          <strong>{day.id}</strong>
          <span>{day.date.split(" ")[0]}</span>
        </button>
      ))}
    </div>
  );
}

function RouteMap({ onSelectDay }: { onSelectDay: (day: DayId) => void }) {
  const [mapError, setMapError] = useState(false);

  return (
    <section className="map-panel paper-panel" aria-labelledby="route-map-title">
      <div className="section-heading map-heading">
        <div>
          <span className="eyebrow">KMZ 路線校準</span>
          <h2 id="route-map-title">四天切開台灣</h2>
        </div>
        <MapTrifold size={26} weight="duotone" aria-hidden="true" />
      </div>
      {mapError ? (
        <div className="map-fallback" role="status">
          <Info size={24} />
          <p>路線圖暫時無法載入，仍可使用下方每日節點與導航。</p>
        </div>
      ) : (
        <div className="map-crop">
          <img
            src="/taiwan-route.png"
            alt="台灣正視投影地圖，四天路線依 KMZ 經緯度由鵝鑾鼻延伸至富貴角"
            onError={() => setMapError(true)}
          />
        </div>
      )}
      <div className="map-legend" aria-label="路線圖例">
        {DAYS.map((day) => (
          <button key={day.id} onClick={() => onSelectDay(day.id)}>
            <span style={{ backgroundColor: day.color }} />
            {day.id}
          </button>
        ))}
      </div>
      <p className="map-note">正視投影 · 北向上 · KMZ 原始座標 · 約 777 km</p>
    </section>
  );
}

function Timeline({ day }: { day: DayPlan }) {
  return (
    <ol className="timeline" style={{ "--day-color": day.color } as React.CSSProperties}>
      {day.timeline.map((item, index) => (
        <li key={`${day.id}-${item.time}`}>
          <span className="timeline-dot">{index + 1}</span>
          <time>{item.time}</time>
          <div>
            <strong>{item.title}</strong>
            <p>{item.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function JourneyView({
  activeDay,
  day,
  onDayChange,
}: {
  activeDay: DayId;
  day: DayPlan;
  onDayChange: (day: DayId) => void;
}) {
  return (
    <>
      <section className="trip-hero" aria-labelledby="trip-title">
        <div className="trip-hero__copy">
          <span className="eyebrow">2026 中秋 · 4 天 3 夜</span>
          <h1 id="trip-title">鵝鑾鼻<span>至</span>富貴角</h1>
          <p>從南端燈塔一路越過中央山脈，抵達台灣最北端。</p>
        </div>
        <dl className="trip-stats">
          <div><dt>全程</dt><dd>約 777<small> km</small></dd></div>
          <div><dt>最高</dt><dd>3,275<small> m</small></dd></div>
          <div><dt>日期</dt><dd>9.25<small> - 9.28</small></dd></div>
        </dl>
      </section>

      <div className="overview-grid">
        <RouteMap onSelectDay={onDayChange} />

        <section className="day-panel paper-panel" aria-labelledby="day-plan-title">
          <DayTabs activeDay={activeDay} onChange={onDayChange} />
          <div className="day-panel__header" style={{ "--day-color": day.color } as React.CSSProperties}>
            <div>
              <span className="day-kicker">{day.id} · {day.date}</span>
              <h2 id="day-plan-title">{day.title}</h2>
              <p>{day.route}</p>
            </div>
            <span className="distance-seal">{day.km}<small>KM</small></span>
          </div>

          <div className="day-meta">
            <div><Compass size={20} weight="duotone" /><span>出發<strong>{day.start}</strong></span></div>
            <div><Mountains size={20} weight="duotone" /><span>夜宿<strong>{day.sleep}</strong></span></div>
          </div>

          <p className="day-summary">{day.summary}</p>
          <div className="alert-strip">
            <Warning size={22} weight="fill" aria-hidden="true" />
            <p>{day.alert}</p>
          </div>

          <div className="subheading">
            <h3>今日節奏</h3>
            <span>{day.timeline.length} 個節點</span>
          </div>
          <Timeline day={day} />

          <a className="primary-action" href={day.mapsUrl} target="_blank" rel="noreferrer">
            <NavigationArrow size={21} weight="fill" />
            開啟 Google Maps 路線
            <ArrowSquareOut size={18} />
          </a>
        </section>
      </div>
    </>
  );
}

function RouteView({
  activeDay,
  day,
  onDayChange,
}: {
  activeDay: DayId;
  day: DayPlan;
  onDayChange: (day: DayId) => void;
}) {
  return (
    <div className="content-view route-view">
      <header className="view-heading">
        <span className="eyebrow">導航節點</span>
        <h1>先選天數，再出發</h1>
        <p>依 KMZ 保留四段路線，Google Maps 連結使用行程中的必要樞紐點。</p>
      </header>
      <DayTabs activeDay={activeDay} onChange={onDayChange} />

      <section className="route-sheet paper-panel" style={{ "--day-color": day.color } as React.CSSProperties}>
        <div className="section-heading">
          <div>
            <span className="day-kicker">{day.id} · {day.km} KM</span>
            <h2>{day.route}</h2>
          </div>
          <NavigationArrow size={27} weight="duotone" />
        </div>
        <ol className="waypoint-list">
          {day.waypoints.map((waypoint, index) => (
            <li key={waypoint}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{waypoint}</strong>
              {index === day.waypoints.length - 1 && <CheckCircle size={22} weight="fill" aria-label="終點" />}
            </li>
          ))}
        </ol>
        <a className="primary-action" href={day.mapsUrl} target="_blank" rel="noreferrer">
          <NavigationArrow size={21} weight="fill" />
          以這些節點導航
          <ArrowSquareOut size={18} />
        </a>
      </section>

      <section className="fuel-section" aria-labelledby="fuel-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">山區補給</span>
            <h2 id="fuel-title">四個關鍵加油站</h2>
          </div>
          <GasPump size={27} weight="duotone" />
        </div>
        <div className="fuel-list">
          {FUEL_STATIONS.map((station) => (
            <article key={station.name}>
              <span className="fuel-day">{station.day}</span>
              <div>
                <h3>{station.name}</h3>
                <p>{station.hours}</p>
              </div>
              <a href={`tel:${station.phone}`} aria-label={`撥打 ${station.name}`} title={`撥打 ${station.name}`}>
                <Phone size={20} weight="bold" />
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function SafetyView() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = window.localStorage.getItem("tct-safety-checklist");
    if (saved) {
      try {
        setChecked(JSON.parse(saved));
      } catch {
        window.localStorage.removeItem("tct-safety-checklist");
      }
    }
  }, []);

  const completed = useMemo(
    () => SAFETY_ITEMS.filter((item) => checked[item.id]).length,
    [checked],
  );

  function toggle(id: string) {
    setChecked((current) => {
      const next = { ...current, [id]: !current[id] };
      window.localStorage.setItem("tct-safety-checklist", JSON.stringify(next));
      return next;
    });
  }

  return (
    <div className="content-view safety-view">
      <header className="view-heading">
        <span className="eyebrow">出發前與路途中</span>
        <h1>安全比里程重要</h1>
        <p>先處理時間線、油量與車況，遇到雨霧就保守調整。</p>
      </header>

      <section className="critical-alert">
        <Warning size={28} weight="fill" />
        <div>
          <strong>兩條硬性時間線</strong>
          <p>Day 2 於 14:00 前進入塔塔加。Day 4 於 16:00 前完成巴陵加油。</p>
        </div>
      </section>

      <section className="checklist paper-panel" aria-labelledby="checklist-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">離線保存</span>
            <h2 id="checklist-title">出發檢查清單</h2>
          </div>
          <span className="progress-count">{completed}/{SAFETY_ITEMS.length}</span>
        </div>
        <div className="checklist-items">
          {SAFETY_ITEMS.map((item) => (
            <button
              key={item.id}
              className={checked[item.id] ? "check-item is-checked" : "check-item"}
              onClick={() => toggle(item.id)}
              aria-pressed={Boolean(checked[item.id])}
            >
              <span className="check-box">{checked[item.id] && <Check size={17} weight="bold" />}</span>
              {item.label}
            </button>
          ))}
        </div>
        <p className="persistence-note"><Info size={16} />勾選結果會保留在這支手機上。</p>
      </section>

      <section className="hazard-grid" aria-labelledby="hazard-title">
        <div className="section-heading full-span">
          <div>
            <span className="eyebrow">路段提示</span>
            <h2 id="hazard-title">四個需要慢下來的地方</h2>
          </div>
          <CarProfile size={27} weight="duotone" />
        </div>
        <article><span>01</span><h3>青山巷</h3><p>窄路易起霧，雨霧時直接放棄並改走主線。</p></article>
        <article><span>02</span><h3>塔塔加</h3><p>山區午後易起霧，保留至少三小時緩衝。</p></article>
        <article><span>03</span><h3>台 7 甲</h3><p>長下坡使用低檔與引擎煞車，分段休息降溫。</p></article>
        <article><span>04</span><h3>北橫</h3><p>補給稀疏，巴陵錯過後不要賭剩餘油量。</p></article>
      </section>

      <section className="emergency-row" aria-label="緊急聯絡">
        <div><ShieldCheck size={24} weight="duotone" /><span>公路路況<strong>1968</strong></span></div>
        <a href="tel:112"><Phone size={20} weight="bold" />緊急求助 112</a>
      </section>
    </div>
  );
}

export function TripCompanion() {
  const [activeView, setActiveView] = useState<ViewId>("journey");
  const [activeDay, setActiveDay] = useState<DayId>("D1");
  const day = DAYS.find((item) => item.id === activeDay) ?? DAYS[0];

  function selectDay(nextDay: DayId) {
    setActiveDay(nextDay);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="回到頂端">
          <span>TCT</span>
          <strong>切地瓜</strong>
        </a>
        <div className="trip-status">
          <span />
          行程資料 v4.1
        </div>
      </header>

      <div id="top" className="page-frame">
        {activeView === "journey" && (
          <JourneyView activeDay={activeDay} day={day} onDayChange={selectDay} />
        )}
        {activeView === "route" && (
          <RouteView activeDay={activeDay} day={day} onDayChange={selectDay} />
        )}
        {activeView === "safety" && <SafetyView />}
      </div>

      <nav className="bottom-nav" aria-label="主要導覽">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={activeView === item.id ? "is-active" : ""}
              onClick={() => {
                setActiveView(item.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-current={activeView === item.id ? "page" : undefined}
            >
              <Icon size={23} weight={activeView === item.id ? "fill" : "regular"} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </main>
  );
}
