import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TCT 切地瓜｜四天縱走旅程夥伴",
    template: "%s｜TCT 切地瓜",
  },
  description: "鵝鑾鼻至富貴角四天三夜自駕縱走：完整時間線、正視路線圖、補給、救援與官方即時查詢入口。",
  applicationName: "TCT 切地瓜",
  manifest: "/manifest.webmanifest",
  authors: [{ name: "TCT Grand Tour" }],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", url: "/pwa-192.png", sizes: "192x192", type: "image/png" },
      { rel: "icon", url: "/pwa-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "TCT 切地瓜",
  },
  openGraph: {
    title: "TCT 切地瓜｜鵝鑾鼻至富貴角",
    description: "四天三夜汽車縱走的手機旅程夥伴。",
    type: "website",
    locale: "zh_TW",
    images: [
      {
        url: "/og.png",
        width: 1728,
        height: 902,
        alt: "TCT 切地瓜，鵝鑾鼻至富貴角四天三夜路線",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TCT 切地瓜｜鵝鑾鼻至富貴角",
    description: "四天三夜汽車縱走的手機旅程夥伴。",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0e2c38",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <head>
        <link rel="preload" href="/fonts/tct-sans.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/tct-serif.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body>{children}</body>
    </html>
  );
}
