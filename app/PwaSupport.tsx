"use client";

import {
  ArrowClockwise,
  CheckCircle,
  DeviceMobile,
  DownloadSimple,
  ShareNetwork,
  WifiHigh,
  WifiSlash,
} from "@phosphor-icons/react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

type NavigatorWithStandalone = Navigator & { standalone?: boolean };

type PwaState = {
  cacheReady: boolean;
  installPrompt: InstallPromptEvent | null;
  installed: boolean;
  isIos: boolean;
  isOnline: boolean;
  registration: ServiceWorkerRegistration | null;
  showIosGuide: boolean;
  updateReady: boolean;
  install: () => Promise<void>;
  applyUpdate: () => void;
  toggleIosGuide: () => void;
};

const PwaContext = createContext<PwaState | null>(null);

function usePwa() {
  const value = useContext(PwaContext);
  if (!value) throw new Error("PWA components must be rendered inside PwaProvider");
  return value;
}

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const [isOnline, setIsOnline] = useState(true);
  const [isIos, setIsIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [cacheReady, setCacheReady] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [updateReady, setUpdateReady] = useState(false);

  useEffect(() => {
    const syncEnvironment = () => {
      setIsOnline(window.navigator.onLine);
      setIsIos(/iphone|ipad|ipod/i.test(window.navigator.userAgent));
      setInstalled(
        window.matchMedia("(display-mode: standalone)").matches ||
          Boolean((window.navigator as NavigatorWithStandalone).standalone),
      );
    };

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setShowIosGuide(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);
    const initialSync = window.setTimeout(syncEnvironment, 0);

    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    let refreshing = false;
    let activeRegistration: ServiceWorkerRegistration | null = null;
    let installingWorker: ServiceWorker | null = null;

    const handleControllerChange = () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    };

    const handleInstallingState = () => {
      if (installingWorker?.state === "installed" && navigator.serviceWorker.controller) {
        setUpdateReady(true);
      }
    };

    const handleUpdateFound = () => {
      installingWorker = activeRegistration?.installing ?? null;
      installingWorker?.addEventListener("statechange", handleInstallingState);
    };

    navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);

    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((nextRegistration) => {
        activeRegistration = nextRegistration;
        setRegistration(nextRegistration);
        setUpdateReady(Boolean(nextRegistration.waiting));
        nextRegistration.addEventListener("updatefound", handleUpdateFound);
        return navigator.serviceWorker.ready;
      })
      .then(() => setCacheReady(true))
      .catch(() => setCacheReady(false));

    return () => {
      navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
      activeRegistration?.removeEventListener("updatefound", handleUpdateFound);
      installingWorker?.removeEventListener("statechange", handleInstallingState);
    };
  }, []);

  const value = useMemo<PwaState>(
    () => ({
      cacheReady,
      installPrompt,
      installed,
      isIos,
      isOnline,
      registration,
      showIosGuide,
      updateReady,
      install: async () => {
        if (installPrompt) {
          await installPrompt.prompt();
          const choice = await installPrompt.userChoice;
          if (choice.outcome === "accepted") setInstallPrompt(null);
          return;
        }
        if (isIos && !installed) setShowIosGuide(true);
      },
      applyUpdate: () => registration?.waiting?.postMessage({ type: "SKIP_WAITING" }),
      toggleIosGuide: () => setShowIosGuide((current) => !current),
    }),
    [cacheReady, installPrompt, installed, isIos, isOnline, registration, showIosGuide, updateReady],
  );

  return (
    <PwaContext.Provider value={value}>
      {!isOnline && (
        <div className="offline-banner" role="status">
          <WifiSlash weight="bold" aria-hidden="true" />
          <span><strong>目前離線</strong> 行程、地圖、安全資訊與電話仍可閱讀</span>
        </div>
      )}
      {children}
    </PwaContext.Provider>
  );
}

export function PwaInstallCard() {
  const {
    applyUpdate,
    cacheReady,
    install,
    installed,
    installPrompt,
    isIos,
    isOnline,
    showIosGuide,
    toggleIosGuide,
    updateReady,
  } = usePwa();

  const canInstall = Boolean(installPrompt) || (isIos && !installed);
  const statusTitle = installed ? "已加入主畫面" : cacheReady ? "離線資料已準備" : "正在準備離線資料";

  return (
    <section className="pwa-card" aria-labelledby="offline-ready-title">
      <div className="pwa-card__heading">
        <span className={`pwa-card__icon ${isOnline ? "is-online" : "is-offline"}`}>
          {isOnline ? <WifiHigh weight="bold" /> : <WifiSlash weight="bold" />}
        </span>
        <div>
          <span className="kicker">MOUNTAIN READY</span>
          <h2 id="offline-ready-title">{statusTitle}</h2>
          <p>首次完整開啟後，四日行程、路線圖、安全資訊、電話、PDF 與 KMZ 會保留在裝置中。</p>
        </div>
      </div>

      <div className="offline-capabilities" aria-label="離線支援範圍">
        <span><CheckCircle weight="fill" /> 行程與正視地圖</span>
        <span><CheckCircle weight="fill" /> 安全資訊與電話</span>
        <span><DownloadSimple weight="bold" /> PDF 與 KMZ</span>
        <span className="requires-online"><WifiHigh weight="bold" /> 官方即時資料需連線</span>
      </div>

      <div className="pwa-actions">
        {canInstall && (
          <button className="pwa-install-button" onClick={install}>
            <DeviceMobile weight="fill" /> 加入主畫面
          </button>
        )}
        {updateReady && (
          <button className="pwa-update-button" onClick={applyUpdate}>
            <ArrowClockwise weight="bold" /> 套用新版
          </button>
        )}
      </div>

      {isIos && !installed && showIosGuide && (
        <div className="ios-install-guide" role="note">
          <ShareNetwork weight="fill" />
          <span>在 Safari 點「分享」，往下選「加入主畫面」，再按右上角「加入」。</span>
          <button onClick={toggleIosGuide}>知道了</button>
        </div>
      )}
    </section>
  );
}
