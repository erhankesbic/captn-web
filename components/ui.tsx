import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { APP_STORE_URL } from "@/lib/site";

export function AppleLogo({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

export function Check({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3 7.3l2.6 2.6L11 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDown({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 6.75L9 11.25l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AppStoreButton({
  label = "Kostenlos im App Store",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-primary ${className}`}
    >
      <AppleLogo />
      {label}
    </a>
  );
}

export function Kicker({
  children,
  tone,
  className = "",
}: {
  children: ReactNode;
  tone?: string;
  className?: string;
}) {
  return (
    <span
      className={`kicker-pill ${className}`}
      style={tone ? ({ "--tone": tone } as CSSProperties) : undefined}
    >
      <span
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: "var(--tone, var(--accent-ink))" }}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

/**
 * Realistischer Natural-Titanium-iPhone-Rahmen mit konzentrischem Radius,
 * seitlichen Titan-Hardware-Tasten und kalibrierter Dynamic Island.
 * Zeigt den echten iOS-26-App-Screenshot (720×1564) ohne Statusleisten-Beschnitt.
 */
export function PhoneFrame({
  src,
  alt,
  width = 290,
  priority = false,
  showIsland = true,
  className = "",
}: {
  src: string;
  alt: string;
  width?: number;
  priority?: boolean;
  showIsland?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`iphone-frame ${className}`}
      style={{ "--phone-w": `${width}px` } as CSSProperties}
    >
      <span className="iphone-btn iphone-btn-left iphone-btn-action" aria-hidden="true" />
      <span className="iphone-btn iphone-btn-left iphone-btn-vol-up" aria-hidden="true" />
      <span className="iphone-btn iphone-btn-left iphone-btn-vol-down" aria-hidden="true" />
      <span className="iphone-btn iphone-btn-right iphone-btn-power" aria-hidden="true" />
      <div className="iphone-screen">
        {showIsland && <div className="iphone-island" aria-hidden="true" />}
        <Image
          src={src}
          alt={alt}
          width={720}
          height={1564}
          priority={priority}
          sizes={`${width}px`}
        />
      </div>
    </div>
  );
}

/**
 * Aufgeklappter Natural-Titanium-iPhone-Duo-Rahmen (1440×1013 Landscape-Foldable).
 * Skaliert per CSS Container Query (cqw) stufenlos von 390px Mobile bis Desktop,
 * mit konzentrischem 3,4-%-Corner-Radius, Titan-Scharnierkappen und subtiler Mittelfalz-Lichtkante.
 */
export function DuoFrame({
  src,
  alt,
  maxWidth = 920,
  priority = false,
  showCrease = true,
  className = "",
}: {
  src: string;
  alt: string;
  maxWidth?: number;
  priority?: boolean;
  showCrease?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`duo-shell ${className}`}
      style={{ "--duo-w": `${maxWidth}px` } as CSSProperties}
    >
      <div className="duo-frame">
        <span className="duo-hinge duo-hinge-top" aria-hidden="true" />
        <span className="duo-hinge duo-hinge-bottom" aria-hidden="true" />
        <span className="duo-edge-btn duo-edge-btn-vol" aria-hidden="true" />
        <span className="duo-edge-btn duo-edge-btn-power" aria-hidden="true" />
        <div className="duo-screen">
          <Image
            src={src}
            alt={alt}
            width={1440}
            height={1013}
            priority={priority}
            sizes={`(max-width: 768px) 94vw, ${maxWidth}px`}
          />
          {showCrease && <div className="duo-crease" aria-hidden="true" />}
        </div>
      </div>
    </div>
  );
}

/** Aktuelles 3D-Liquid-Glass App-Icon (adaptiv Hell & Dunkel ohne Hydration-Flackern). */
export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <span
      className="relative inline-block flex-none overflow-hidden rounded-[22.5%] shadow-[0_2px_8px_-2px_rgba(17,19,23,0.18),0_0_0_0.5px_rgba(17,19,23,0.08)]"
      style={{ width: size, height: size }}
    >
      <Image
        src="/brand/icon-light.webp"
        alt=""
        width={size * 2}
        height={size * 2}
        className="theme-light-only h-full w-full object-cover"
      />
      <Image
        src="/brand/icon-dark.webp"
        alt=""
        width={size * 2}
        height={size * 2}
        className="theme-dark-only h-full w-full object-cover"
      />
    </span>
  );
}

/** 3D Liquid Glass Captain Skulptur (1:1 aus der App — CaptainSculpture). */
export function CaptainSculpture({
  size = 180,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-block select-none ${className}`}
      style={{ width: size, aspectRatio: "640 / 560" }}
    >
      <Image
        src="/brand/captain-sculpture-light.webp"
        alt="Capt'n 3D-Liquid-Glass-Figur"
        width={640}
        height={560}
        sizes={`${size}px`}
        className="theme-light-only h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(8,157,133,0.18)]"
      />
      <Image
        src="/brand/captain-sculpture-dark.webp"
        alt="Capt'n 3D-Liquid-Glass-Figur"
        width={640}
        height={560}
        sizes={`${size}px`}
        className="theme-dark-only h-full w-full object-contain drop-shadow-[0_22px_38px_rgba(40,232,196,0.22)]"
      />
    </span>
  );
}
