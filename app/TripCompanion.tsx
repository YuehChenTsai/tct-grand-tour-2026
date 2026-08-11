"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  BookOpenText,
  CalendarDots,
  Car,
  Check,
  CheckCircle,
  CloudSun,
  Compass,
  DownloadSimple,
  FirstAid,
  FlagCheckered,
  GasPump,
  HouseLine,
  Info,
  MapTrifold as RouteIcon,
  MapPin,
  MoonStars,
  Mountains,
  NavigationArrow,
  Phone,
  RoadHorizon,
  SealCheck,
  ShieldCheck,
  Sparkle,
  Timer,
  Warning,
} from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  criticalRisks,
  days,
  fuelStops,
  mapsDirections,
  mapsSearch,
  officialLinks,
  policeStops,
  pdfCoverage,
  safetyChecklist,
  stampStops,
  tripFacts,
  type DayPlan,
  type Stop,
} from "./tripData";
import { PwaInstallCard, PwaProvider } from "./PwaSupport";

type MainView = "journey" | "route" | "safety";
type JourneyView = "home" | "day" | "enroute";
type DirectoryView = "fuel" | "rescue";

const storageKeys = {
  checklist: "tct-safety-checklist",
  stamps: "tct-stamp-checklist",
  progress: "tct-day-progress",
} as const;

function readStored<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function stopIcon(kind: Stop["kind"]) {
  switch (kind) {
    case "fuel":
      return GasPump;
    case "food":
      return Sparkle;
    case "stay":
      return HouseLine;
    case "view":
      return Mountains;
    case "deadline":
      return Timer;
    case "drive":
      return Car;
    default:
      return FlagCheckered;
  }
}

function ExternalLink({ href, children, className = "", onlineOnly = false }: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onlineOnly?: boolean;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer" data-online-only={onlineOnly || undefined}>
      {children}
      {onlineOnly && <span className="sr-only">需要網路連線</span>}
    </a>
  );
}

function AppHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={`app-header ${compact ? "app-header--compact" : ""}`}>
      <a href="#top" className="brand-mark" aria-label="回到頁首">
        <span className="brand-mark__route" aria-hidden="true" />
        <span>
          <strong>TCT</strong>
          <small>GRAND TOUR</small>
        </span>
      </a>
      <div className="trip-chip">
        <CalendarDots weight="bold" aria-hidden="true" />
        <span>中秋四日</span>
      </div>
    </header>
  );
}

function BackBar({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="back-bar">
      <button className="icon-button" onClick={onBack} aria-label="返回">
        <ArrowLeft weight="bold" />
      </button>
      <span>{title}</span>
      <span className="back-bar__spacer" />
    </div>
  );
}

function BottomNav({ active, onChange }: { active: MainView; onChange: (view: MainView) => void }) {
  const items = [
    { id: "journey" as const, label: "旅程", icon: RoadHorizon },
    { id: "route" as const, label: "路線", icon: RouteIcon },
    { id: "safety" as const, label: "安心", icon: ShieldCheck },
  ];

  return (
    <nav className="bottom-nav" aria-label="主要功能">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className={active === item.id ? "is-active" : ""}
            onClick={() => onChange(item.id)}
            aria-current={active === item.id ? "page" : undefined}
          >
            <Icon weight={active === item.id ? "fill" : "regular"} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

function FactPill({ value, label }: { value: string; label: string }) {
  return (
    <div className="fact-pill">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function HomeScreen({ onOpenDay }: { onOpenDay: (day: number) => void }) {
  return (
    <div className="screen home-screen">
      <AppHeader />

      <section className="hero" aria-labelledby="hero-title">
        <div className="eyebrow"><Compass weight="fill" /> 2026.09.25 - 09.28</div>
        <h1 id="hero-title">從最南，<br />一路切到最北。</h1>
        <p>鵝鑾鼻至富貴角，四天三夜汽車縱走。把每一個轉彎、補給和不能錯過的時間點，收進旅伴的手機。</p>

        <div className="hero-facts" aria-label="旅程摘要">
          <FactPill value={`約 ${tripFacts.primaryKm}`} label="KM 導航主線" />
          <FactPill value="3,275" label="M 最高海拔" />
          <FactPill value="4D3N" label="四天三夜" />
        </div>

        <figure className="route-hero">
          <Image src="/taiwan-route-app.png" width={960} height={1240} priority unoptimized alt="四天路線正視投影台灣地圖，從鵝鑾鼻經那瑪夏、清境、三星至富貴角" />
          <figcaption>
            <span>KMZ 導航幾何</span>
            <strong>776.5 km</strong>
          </figcaption>
        </figure>
      </section>

      <section className="today-section" aria-labelledby="today-title">
        <div className="section-heading">
          <div>
            <span className="kicker">START HERE</span>
            <h2 id="today-title">四天行程</h2>
          </div>
          <span className="source-tag">KMZ × PDF</span>
        </div>

        <div className="day-stack">
          {days.map((day) => (
            <button key={day.id} className="day-card" onClick={() => onOpenDay(day.id)} style={{ "--day-color": day.accent } as React.CSSProperties}>
              <span className="day-card__number">0{day.id}</span>
              <span className="day-card__main">
                <small>{day.date}・{day.short}</small>
                <strong>{day.route}</strong>
                <span>{day.start} 出發 · 約 {day.km} km</span>
              </span>
              <ArrowRight weight="bold" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section className="important-note">
        <Warning weight="fill" />
        <div>
          <span>全程最重要的時間點 <em className="freshness-tag freshness-tag--plan">計畫資料</em></span>
          <strong>D2 塔塔加路段 17:30 後可能管制</strong>
          <p>以 14:00 前進入為目標；遇封閉或現場管制，不闖、不繞小路。</p>
        </div>
      </section>

      <section className="quick-official" aria-labelledby="quick-tools-title">
        <div className="section-heading">
          <div>
            <span className="kicker">BEFORE YOU DRIVE</span>
            <h2 id="quick-tools-title">出發前，先看三件事</h2>
          </div>
        </div>
        <div className="official-mini-grid">
          {officialLinks.map((link) => (
            <ExternalLink key={link.href} href={link.href} className="official-mini" onlineOnly>
              <span><strong>{link.label}</strong><small>即時資料</small></span>
              <ArrowSquareOut weight="bold" />
            </ExternalLink>
          ))}
        </div>
      </section>

      <PwaInstallCard />
    </div>
  );
}

function DayScreen({ day, onBack, onEnRoute }: { day: DayPlan; onBack: () => void; onEnRoute: () => void }) {
  return (
    <div className="screen day-screen" style={{ "--day-color": day.accent } as React.CSSProperties}>
      <BackBar title={`DAY 0${day.id}`} onBack={onBack} />

      <section className="day-hero">
        <span className="kicker">{day.short}</span>
        <h1>{day.route}</h1>
        <p>{day.subtitle}</p>
        <div className="day-metrics">
          <span><Timer weight="bold" /> {day.start}–{day.finish}</span>
          <span><RouteIcon weight="bold" /> 約 {day.km} km</span>
          <span><HouseLine weight="bold" /> {day.lodging}</span>
        </div>
      </section>

      {day.deadline && (
        <section className="deadline-card" aria-label="今日硬性時間">
          <span className="deadline-card__icon"><Timer weight="fill" /></span>
          <div>
            <small>HARD DEADLINE <em className="freshness-tag freshness-tag--plan">計畫資料</em></small>
            <strong>{day.deadline}</strong>
          </div>
        </section>
      )}

      <section className="action-row action-row--sticky">
        <ExternalLink href={mapsDirections(day)} className="primary-action">
          <NavigationArrow weight="fill" /> 開啟今日導航
        </ExternalLink>
        <button className="secondary-action" onClick={onEnRoute}>
          <Car weight="fill" /> 途中模式
        </button>
        <p>導航與查詢請由副駕操作；駕駛勿操作手機。</p>
      </section>

      <section className="timeline-section" aria-labelledby="timeline-title">
        <div className="section-heading">
          <div>
            <span className="kicker">TODAY&apos;S FLOW</span>
            <h2 id="timeline-title">今日時間線</h2>
          </div>
          <span className="source-tag">完整規劃</span>
        </div>
        <div className="timeline">
          {day.stops.map((stop, index) => {
            const Icon = stopIcon(stop.kind);
            return (
              <article className={`timeline-item timeline-item--${stop.kind}`} key={`${stop.time}-${stop.title}`}>
                <div className="timeline-item__rail">
                  <span className="timeline-item__icon"><Icon weight="fill" /></span>
                  {index < day.stops.length - 1 && <span className="timeline-item__line" />}
                </div>
                <div className="timeline-item__content">
                  <time>{stop.time}</time>
                  <h3>{stop.title}</h3>
                  <p>{stop.summary}</p>
                  <details>
                    <summary>查看完整資訊</summary>
                    <div className="stop-detail">
                      {stop.detail && <p>{stop.detail}</p>}
                      {stop.address && <p><MapPin weight="fill" /> {stop.address}</p>}
                      {stop.sourceNote && <small>{stop.sourceNote}</small>}
                      {stop.kind === "deadline" && <span className="freshness-tag freshness-tag--plan">計畫資料</span>}
                      <div className="stop-actions">
                        {stop.phone && <a href={`tel:${stop.phone}`}><Phone weight="fill" /> {stop.phone}</a>}
                        {stop.mapsQuery && <ExternalLink href={mapsSearch(stop.mapsQuery)}><NavigationArrow weight="fill" /> 地圖</ExternalLink>}
                      </div>
                    </div>
                  </details>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {day.moon && (
        <section className="moon-section" aria-labelledby="moon-title">
          <div className="section-heading section-heading--light">
            <div>
              <span className="kicker">MID-AUTUMN NIGHT</span>
              <h2 id="moon-title"><MoonStars weight="fill" /> 清境賞月備選</h2>
            </div>
          </div>
          <div className="moon-list">
            {day.moon.map((spot) => (
              <ExternalLink key={spot.title} href={mapsSearch(spot.query)} className="moon-spot">
                <span><strong>{spot.title}</strong><small>{spot.note}</small></span>
                <ArrowSquareOut weight="bold" />
              </ExternalLink>
            ))}
          </div>
        </section>
      )}

      <section className="day-cautions">
        <div className="section-heading">
          <div>
            <span className="kicker">ROAD NOTES</span>
            <h2>今天要記得</h2>
          </div>
          <span className="freshness-tag freshness-tag--plan">計畫資料</span>
        </div>
        <ul>
          {day.cautions.map((item) => <li key={item}><Warning weight="fill" /><span>{item}</span></li>)}
        </ul>
      </section>
    </div>
  );
}

function EnRouteScreen({ day, progress, setProgress, onBack }: {
  day: DayPlan;
  progress: number;
  setProgress: (value: number) => void;
  onBack: () => void;
}) {
  const currentIndex = Math.min(progress, day.stops.length - 1);
  const stop = day.stops[currentIndex];
  const nextStop = day.stops[Math.min(currentIndex + 1, day.stops.length - 1)];
  const completed = currentIndex >= day.stops.length - 1;

  return (
    <div className="screen enroute-screen" style={{ "--day-color": day.accent } as React.CSSProperties}>
      <BackBar title={`DAY 0${day.id}・途中模式`} onBack={onBack} />

      <section className="enroute-status">
        <span className="pulse-dot" aria-hidden="true" />
        <div>
          <small>ON THE ROAD</small>
          <strong>{day.route}</strong>
        </div>
        <span>{currentIndex + 1}/{day.stops.length}</span>
      </section>

      <figure className="enroute-map">
        <Image src={day.map} width={1100} height={620} unoptimized alt={`${day.route} 正視投影路線圖`} />
        <figcaption>
          <span>今日導航主線</span>
          <strong>約 {day.km} km</strong>
        </figcaption>
      </figure>

      <section className="now-card">
        <span className="kicker">{completed ? "DAY COMPLETE" : "CURRENT STOP"}</span>
        <time>{stop.time}</time>
        <h1>{stop.title}</h1>
        <p>{stop.summary}</p>
        {stop.mapsQuery && (
          <ExternalLink href={mapsSearch(stop.mapsQuery)} className="primary-action">
            <NavigationArrow weight="fill" /> 開啟 Google Maps
          </ExternalLink>
        )}
      </section>

      {!completed && (
        <section className="next-card">
          <small>NEXT</small>
          <div>
            <time>{nextStop.time}</time>
            <strong>{nextStop.title}</strong>
            <p>{nextStop.summary}</p>
          </div>
        </section>
      )}

      {day.deadline && (
        <section className="enroute-alert"><Timer weight="fill" /><span>{day.deadline}</span></section>
      )}

      <section className="progress-control">
        <button disabled={currentIndex === 0} onClick={() => setProgress(Math.max(0, currentIndex - 1))}>
          <ArrowLeft weight="bold" /> 上一站
        </button>
        <button className="progress-control__next" disabled={completed} onClick={() => setProgress(Math.min(day.stops.length - 1, currentIndex + 1))}>
          <CheckCircle weight="fill" /> {completed ? "今日完成" : "已抵達，前往下一站"}
        </button>
      </section>
      <p className="passenger-note"><ShieldCheck weight="fill" /> 所有操作交給副駕；駕駛專心看路。</p>
    </div>
  );
}

function RouteScreen({ activeDay, setActiveDay }: { activeDay: number; setActiveDay: (day: number) => void }) {
  const day = days[activeDay - 1];
  return (
    <div className="screen route-screen" style={{ "--day-color": day.accent } as React.CSSProperties}>
      <AppHeader compact />
      <section className="page-intro">
        <span className="kicker">ROUTE ATLAS</span>
        <h1>四日路線圖</h1>
        <p>路徑依 KMZ 實際經緯度繪製，採正視俯瞰、不做 45° 傾斜。</p>
      </section>

      <div className="day-tabs" role="tablist" aria-label="選擇天數">
        {days.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={day.id === item.id}
            className={day.id === item.id ? "is-active" : ""}
            style={{ "--tab-color": item.accent } as React.CSSProperties}
            onClick={() => setActiveDay(item.id)}
          >
            <small>DAY</small>0{item.id}
          </button>
        ))}
      </div>

      <section className="route-summary">
        <span className="kicker">{day.short}</span>
        <h2>{day.route}</h2>
        <div><span>{day.start} 出發</span><span>約 {day.km} km</span></div>
      </section>

      <figure className="route-map-large">
        <Image src={day.map} width={1100} height={620} unoptimized alt={`${day.route} 正視投影路線圖與編號節點`} />
        <figcaption>依 KMZ 座標重分日界・正視投影 <span className="freshness-tag freshness-tag--plan">計畫資料</span></figcaption>
      </figure>

      <ExternalLink href={mapsDirections(day)} className="primary-action route-nav-action">
        <NavigationArrow weight="fill" /> 開啟 DAY 0{day.id} 導航
      </ExternalLink>
      <p className="passenger-note"><ShieldCheck weight="fill" /> 實際導航、管制與現場路況優先。</p>

      <section className="waypoint-section" aria-labelledby="waypoint-title">
        <div className="section-heading">
          <div>
            <span className="kicker">WAYPOINTS</span>
            <h2 id="waypoint-title">途經節點</h2>
          </div>
        </div>
        <ol className="waypoint-list">
          {day.waypoints.map((point, index) => (
            <li key={point.label}>
              <span className="waypoint-number">{String(index + 1).padStart(2, "0")}</span>
              <span><strong>{point.label}</strong><small>{point.note}</small></span>
              <ExternalLink href={mapsSearch(point.query ?? point.label)} aria-label={`在地圖開啟 ${point.label}`}><NavigationArrow weight="fill" /></ExternalLink>
            </li>
          ))}
        </ol>
      </section>

      <section className="route-warnings">
        <h2><Warning weight="fill" /> 此段提醒 <span className="freshness-tag freshness-tag--plan">計畫資料</span></h2>
        {day.cautions.map((item) => <p key={item}>{item}</p>)}
      </section>
    </div>
  );
}

function SafetyScreen({ checked, toggleCheck, stamped, toggleStamp }: {
  checked: number[];
  toggleCheck: (index: number) => void;
  stamped: number[];
  toggleStamp: (index: number) => void;
}) {
  const [directory, setDirectory] = useState<DirectoryView>("fuel");

  return (
    <div className="screen safety-screen">
      <AppHeader compact />
      <section className="safety-hero">
        <span className="kicker">SAFETY CENTER</span>
        <h1>安心，比準時重要。</h1>
        <p>即時路況以官方查詢與現場管制為準。網站不顯示假即時數據，讓每一個入口都能追溯。</p>
      </section>

      <section className="official-section" aria-labelledby="official-title">
        <div className="section-heading section-heading--light">
          <div>
            <span className="kicker">LIVE CHECK</span>
            <h2 id="official-title">出發前官方查詢</h2>
          </div>
        </div>
        <div className="official-grid">
          {officialLinks.map((link, index) => {
            const Icon = index === 0 ? RoadHorizon : index === 1 ? Car : CloudSun;
            return (
              <ExternalLink key={link.href} href={link.href} className="official-card" onlineOnly>
                <span className="official-card__icon"><Icon weight="fill" /></span>
                <span className="official-card__copy">
                  <small>{link.title}</small>
                  <strong>{link.label}</strong>
                  <span>{link.note}</span>
                  <em className="freshness-tag freshness-tag--live">{link.freshness}</em>
                </span>
                <ArrowSquareOut weight="bold" />
              </ExternalLink>
            );
          })}
        </div>
      </section>

      <section className="risk-section" aria-labelledby="risk-title">
        <div className="section-heading">
          <div>
            <span className="kicker">DO NOT MISS</span>
            <h2 id="risk-title">四個高風險節點</h2>
          </div>
        </div>
        <div className="risk-grid">
          {criticalRisks.map((risk, index) => (
            <article className="risk-card" key={risk.title}>
              <span>0{index + 1}</span>
              <div>
                <div className="risk-card__meta"><small>{risk.level}</small><em className="freshness-tag freshness-tag--plan">{risk.freshness}</em></div>
                <h3>{risk.title}</h3><p>{risk.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="checklist-section" aria-labelledby="checklist-title">
        <div className="section-heading">
          <div>
            <span className="kicker">PRE-FLIGHT</span>
            <h2 id="checklist-title">出發檢查</h2>
          </div>
          <span className="completion-count">{checked.length}/{safetyChecklist.length}</span>
        </div>
        <div className="check-list">
          {safetyChecklist.map((item, index) => (
            <label className={checked.includes(index) ? "is-checked" : ""} key={item}>
              <input type="checkbox" checked={checked.includes(index)} onChange={() => toggleCheck(index)} />
              <span className="custom-check">{checked.includes(index) && <Check weight="bold" />}</span>
              <span>{item}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="altitude-card">
        <Mountains weight="fill" />
        <div>
          <span className="kicker">HIGH ALTITUDE</span>
          <h2>武嶺 3,275m</h2>
          <p>緩慢活動、保暖補水。若持續頭痛、噁心、步態不穩或呼吸困難，立刻停止上升並往低海拔移動；嚴重時撥 119。</p>
        </div>
      </section>

      <section className="directory-section" aria-labelledby="directory-title">
        <div className="section-heading">
          <div>
            <span className="kicker">ON-ROAD DIRECTORY</span>
            <h2 id="directory-title">補給與救援</h2>
          </div>
        </div>
        <div className="segmented-control" role="tablist">
          <button role="tab" aria-selected={directory === "fuel"} className={directory === "fuel" ? "is-active" : ""} onClick={() => setDirectory("fuel")}><GasPump weight="fill" /> 加油站</button>
          <button role="tab" aria-selected={directory === "rescue"} className={directory === "rescue" ? "is-active" : ""} onClick={() => setDirectory("rescue")}><FirstAid weight="fill" /> 派出所</button>
        </div>

        {directory === "fuel" ? (
          <div className="directory-list">
            {fuelStops.map((station) => (
              <article className="directory-card" key={station.title}>
                <span className="directory-card__day">{station.day}</span>
                <div>
                  <h3>{station.title}</h3>
                  <strong>{station.hours}</strong>
                  <p>{station.address}</p>
                  <small>{station.source}</small>
                  <div className="directory-actions">
                    <a href={`tel:${station.phone}`}><Phone weight="fill" /> 撥打</a>
                    <ExternalLink href={mapsSearch(station.query)}><NavigationArrow weight="fill" /> 導航</ExternalLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="directory-list police-list">
            <div className="emergency-row">
              <a href="tel:110"><strong>110</strong><span>警察</span><Phone weight="fill" /></a>
              <a href="tel:119"><strong>119</strong><span>消防救護</span><Phone weight="fill" /></a>
            </div>
            {policeStops.map((station) => (
              <article className="directory-card" key={station.title}>
                <span className="directory-card__day">{station.day}</span>
                <div>
                  <small>{station.area}</small>
                  <h3>{station.title}</h3>
                  <ExternalLink href={mapsSearch(station.query)} className="single-map-link"><NavigationArrow weight="fill" /> 開啟位置</ExternalLink>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="stamp-section" aria-labelledby="stamp-title">
        <div className="section-heading">
          <div>
            <span className="kicker">STAMP QUEST</span>
            <h2 id="stamp-title">沿途紀念章</h2>
          </div>
          <span className="completion-count">{stamped.length}/{stampStops.length}</span>
        </div>
        <div className="stamp-list">
          {stampStops.map((stamp, index) => (
            <button key={stamp.title} className={stamped.includes(index) ? "is-stamped" : ""} onClick={() => toggleStamp(index)}>
              <span className="stamp-seal">{stamped.includes(index) ? <SealCheck weight="fill" /> : <Sparkle weight="regular" />}</span>
              <span><small>{stamp.day}</small><strong>{stamp.title}</strong></span>
            </button>
          ))}
        </div>
      </section>

      <section className="source-section" aria-labelledby="source-title">
        <div className="section-heading">
          <div>
            <span className="kicker">SOURCES</span>
            <h2 id="source-title">原始資料與里程說明</h2>
          </div>
        </div>
        <div className="distance-ledger">
          <div><strong>777 km</strong><span>本網站主數字・KMZ 實際幾何約 776.5 km</span></div>
          <div><strong>946 km</strong><span>PDF 行程估算・D1–D4 為 250／296／180／220</span></div>
          <div><strong>745 km</strong><span>文字規劃估算・D1–D4 為 185／210／150／200</span></div>
        </div>
        <p className="source-explainer"><Info weight="fill" /> 三種數字源自不同估算方式，不互相覆蓋；實際里程仍以當日導航、改道與車輛里程表為準。</p>
        <div className="freshness-legend" aria-label="資料時效說明">
          <div><span className="freshness-tag freshness-tag--plan">計畫資料</span><p>來自 PDF、文字規劃與 KMZ，供行前排程與風險提示，不代表目前道路已開放。</p></div>
          <div><span className="freshness-tag freshness-tag--live">即時資料入口</span><p>公路局、1968 與氣象署的外部官方查詢，需要網路連線，並以現場管制為準。</p></div>
        </div>
        <details className="coverage-audit">
          <summary><span>PDF 資料覆蓋表</span><strong>4 / 4 頁・100%</strong></summary>
          <div className="coverage-audit__body">
            {pdfCoverage.map((item) => (
              <div key={item.page}>
                <span>第 {item.page} 頁</span>
                <p><strong>{item.title}</strong><small>{item.scope}</small></p>
                <CheckCircle weight="fill" aria-label="已覆蓋" />
              </div>
            ))}
          </div>
        </details>
        <div className="download-grid">
          <a href="/TCT-4D-guide.pdf" download><BookOpenText weight="fill" /><span><strong>完整行程 PDF</strong><small>四頁原稿・已納入離線快取</small></span><DownloadSimple weight="bold" /></a>
          <a href="/Grand-Tour-TCT-4D.kmz" download><RouteIcon weight="fill" /><span><strong>原始路線 KMZ</strong><small>正確經緯度・已納入離線快取</small></span><DownloadSimple weight="bold" /></a>
        </div>
      </section>
    </div>
  );
}

export function TripCompanion() {
  const [mainView, setMainView] = useState<MainView>("journey");
  const [journeyView, setJourneyView] = useState<JourneyView>("home");
  const [activeDay, setActiveDay] = useState(1);
  const [checked, setChecked] = useState<number[]>(() => readStored(storageKeys.checklist, []));
  const [stamped, setStamped] = useState<number[]>(() => readStored(storageKeys.stamps, []));
  const [progress, setProgressState] = useState<Record<number, number>>(() =>
    readStored(storageKeys.progress, { 1: 0, 2: 0, 3: 0, 4: 0 }),
  );

  const day = useMemo(() => days[activeDay - 1], [activeDay]);

  useEffect(() => {
    window.localStorage.setItem(storageKeys.checklist, JSON.stringify(checked));
    window.localStorage.setItem(storageKeys.stamps, JSON.stringify(stamped));
    window.localStorage.setItem(storageKeys.progress, JSON.stringify(progress));
  }, [checked, stamped, progress]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [mainView, journeyView, activeDay]);

  const changeMainView = (view: MainView) => {
    setMainView(view);
    if (view === "journey") setJourneyView("home");
  };

  const openDay = (dayId: number) => {
    setActiveDay(dayId);
    setJourneyView("day");
  };

  const toggleValue = (values: number[], value: number) =>
    values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

  return (
    <PwaProvider>
      <main id="top" className="app-shell">
        <div className="paper-texture" aria-hidden="true" />
        <div className="app-frame">
        {mainView === "journey" && journeyView === "home" && <HomeScreen onOpenDay={openDay} />}
        {mainView === "journey" && journeyView === "day" && (
          <DayScreen day={day} onBack={() => setJourneyView("home")} onEnRoute={() => setJourneyView("enroute")} />
        )}
        {mainView === "journey" && journeyView === "enroute" && (
          <EnRouteScreen
            day={day}
            progress={progress[day.id] ?? 0}
            setProgress={(value) => setProgressState((current) => ({ ...current, [day.id]: value }))}
            onBack={() => setJourneyView("day")}
          />
        )}
        {mainView === "route" && <RouteScreen activeDay={activeDay} setActiveDay={setActiveDay} />}
        {mainView === "safety" && (
          <SafetyScreen
            checked={checked}
            toggleCheck={(index) => setChecked((current) => toggleValue(current, index))}
            stamped={stamped}
            toggleStamp={(index) => setStamped((current) => toggleValue(current, index))}
          />
        )}
        </div>
        <BottomNav active={mainView} onChange={changeMainView} />
      </main>
    </PwaProvider>
  );
}
