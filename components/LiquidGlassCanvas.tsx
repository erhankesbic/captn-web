"use client";

import { useEffect, useRef } from "react";

export type LiquidGlassPalette =
  | "aurora"
  | "training"
  | "success"
  | "nutrition"
  | "progress"
  | "journey";

export interface LiquidGlassCanvasProps {
  variant: "hero" | "duo" | "finale";
  palette?: LiquidGlassPalette;
  className?: string;
}

type RgbTuple = readonly [number, number, number];
type MutableRgb = [number, number, number];

interface PaletteDefinition {
  /** Smoked Editorial Jewel base tones (1:1 from CaptnGlass.swift `colors`) */
  dark0: RgbTuple;
  dark1: RgbTuple;
  dark2: RgbTuple;
  /** Luminous atmospheric mineral tones (1:1 from CaptnGlass.swift `auraColors`) */
  aura0: RgbTuple;
  aura1: RgbTuple;
  aura2: RgbTuple;
  /** Subtle Fresnel rim tint */
  tint: RgbTuple;
}

/**
 * Exact Smoked Editorial Jewel & Mineral Aura RGB values calibrated 1:1 to
 * Captn/Design/CaptnGlass.swift (`CaptnAmbient`), converted to linear space
 * before blending in GLSL and encoded back to sRGB on output.
 */
const PALETTE_DEFS: Record<LiquidGlassPalette, PaletteDefinition> = {
  aurora: {
    dark0: [0.10, 0.35, 0.38],
    dark1: [0.13, 0.28, 0.46],
    dark2: [0.23, 0.22, 0.47],
    aura0: [0.14, 0.62, 0.66],
    aura1: [0.20, 0.50, 0.80],
    aura2: [0.44, 0.40, 0.80],
    tint: [0.16, 0.91, 0.77],
  },
  training: {
    dark0: [0.09, 0.34, 0.37],
    dark1: [0.08, 0.31, 0.41],
    dark2: [0.11, 0.28, 0.46],
    aura0: [0.10, 0.60, 0.58],
    aura1: [0.12, 0.50, 0.66],
    aura2: [0.18, 0.44, 0.74],
    tint: [0.14, 0.86, 0.78],
  },
  success: {
    dark0: [0.11, 0.37, 0.26],
    dark1: [0.09, 0.34, 0.28],
    dark2: [0.09, 0.32, 0.33],
    aura0: [0.16, 0.64, 0.42],
    aura1: [0.14, 0.60, 0.48],
    aura2: [0.14, 0.56, 0.56],
    tint: [0.30, 0.88, 0.61],
  },
  nutrition: {
    dark0: [0.17, 0.35, 0.25],
    dark1: [0.14, 0.33, 0.27],
    dark2: [0.19, 0.34, 0.23],
    aura0: [0.24, 0.62, 0.40],
    aura1: [0.18, 0.56, 0.42],
    aura2: [0.36, 0.58, 0.34],
    tint: [0.36, 0.86, 0.56],
  },
  progress: {
    dark0: [0.42, 0.25, 0.18],
    dark1: [0.41, 0.22, 0.21],
    dark2: [0.37, 0.19, 0.26],
    aura0: [0.78, 0.48, 0.26],
    aura1: [0.74, 0.38, 0.34],
    aura2: [0.62, 0.32, 0.46],
    tint: [0.96, 0.61, 0.34],
  },
  journey: {
    dark0: [0.27, 0.21, 0.43],
    dark1: [0.23, 0.19, 0.46],
    dark2: [0.19, 0.22, 0.46],
    aura0: [0.48, 0.38, 0.78],
    aura1: [0.38, 0.38, 0.80],
    aura2: [0.30, 0.44, 0.80],
    tint: [0.55, 0.62, 1.00],
  },
};

function srgbChannelToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function srgbToLinear(rgb: RgbTuple): MutableRgb {
  return [
    srgbChannelToLinear(rgb[0]),
    srgbChannelToLinear(rgb[1]),
    srgbChannelToLinear(rgb[2]),
  ];
}

function copyRgb(dst: MutableRgb, src: RgbTuple): void {
  dst[0] = src[0];
  dst[1] = src[1];
  dst[2] = src[2];
}

function setLinearFromSrgb(dst: MutableRgb, src: RgbTuple): void {
  dst[0] = srgbChannelToLinear(src[0]);
  dst[1] = srgbChannelToLinear(src[1]);
  dst[2] = srgbChannelToLinear(src[2]);
}

function lerpRgb(cur: MutableRgb, tgt: RgbTuple, alpha: number): void {
  cur[0] += (tgt[0] - cur[0]) * alpha;
  cur[1] += (tgt[1] - cur[1]) * alpha;
  cur[2] += (tgt[2] - cur[2]) * alpha;
}

/** Exact Captn Hero Mineral Palette (#089D85, #1E7BC9, #5E64D8) + surfaces */
const HERO_LIGHT_BASE = srgbToLinear([0xf6 / 255, 0xf6 / 255, 0xf3 / 255]); // #F6F6F3 Alabaster
const HERO_DARK_BASE = srgbToLinear([0x0b / 255, 0x0c / 255, 0x0f / 255]); // #0B0C0F Graphite Velvet
const STAGE_OBSIDIAN_BASE = srgbToLinear([0x07 / 255, 0x09 / 255, 0x0d / 255]); // #07090D Deep Smoked Obsidian

const HERO_MINERAL_TEAL = srgbToLinear([0x08 / 255, 0x9d / 255, 0x85 / 255]); // #089D85
const HERO_MINERAL_SAPPHIRE = srgbToLinear([0x1e / 255, 0x7b / 255, 0xc9 / 255]); // #1E7BC9
const HERO_MINERAL_INDIGO = srgbToLinear([0x5e / 255, 0x64 / 255, 0xd8 / 255]); // #5E64D8
const HERO_MINT_SPECULAR = srgbToLinear([0x28 / 255, 0xe8 / 255, 0xc4 / 255]); // #28E8C4

/**
 * Shared scroll-pause tracker across all LiquidGlassCanvas instances.
 * While the user actively scrolls, every WebGL canvas pauses its rAF loop immediately
 * (0% GPU during scroll → rock-solid 120fps compositor scrolling) and resumes cleanly
 * 140ms after scroll settles.
 */
type ScrollListener = (scrolling: boolean) => void;
const scrollListeners = new Set<ScrollListener>();
let globalScrolling = false;
let scrollSettleTimer: number | null = null;
let scrollHooked = false;

function handleGlobalScroll(): void {
  if (!globalScrolling) {
    globalScrolling = true;
    scrollListeners.forEach((fn) => fn(true));
  }
  if (scrollSettleTimer !== null) {
    window.clearTimeout(scrollSettleTimer);
  }
  scrollSettleTimer = window.setTimeout(() => {
    scrollSettleTimer = null;
    globalScrolling = false;
    scrollListeners.forEach((fn) => fn(false));
  }, 140);
}

function subscribeGlobalScroll(fn: ScrollListener): () => void {
  scrollListeners.add(fn);
  if (!scrollHooked && typeof window !== "undefined") {
    scrollHooked = true;
    window.addEventListener("scroll", handleGlobalScroll, { passive: true });
  }
  return () => {
    scrollListeners.delete(fn);
    if (scrollListeners.size === 0 && scrollHooked && typeof window !== "undefined") {
      window.removeEventListener("scroll", handleGlobalScroll);
      if (scrollSettleTimer !== null) {
        window.clearTimeout(scrollSettleTimer);
        scrollSettleTimer = null;
      }
      globalScrolling = false;
      scrollHooked = false;
    }
  };
}

/**
 * Single-draw-call fullscreen triangle vertex shader (WebGL1 & WebGL2 compatible).
 */
const VERTEX_SHADER_SOURCE = /* glsl */ `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

/**
 * Ultra-fast single-pass GLSL Liquid Glass & Optical Caustics shader:
 * - Zero multi-pass transmission render targets, zero PMREM cubemap lookups
 * - Lightweight 2-octave smooth value-noise fluid field + analytic caustic filaments
 * - Crisp analytical Fresnel optical glass arcs, rings & ribbons computed directly in GLSL
 * - Calibrated Linear -> sRGB encoding + micro-dither (< 0.5ms GPU @ 1.0 DPR)
 */
const FRAGMENT_SHADER_SOURCE = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform float uAspect;
  uniform float uTheme;     // 0.0 = Light Alabaster, 1.0 = Dark Graphite
  uniform float uVariant;   // 0.0 = hero, 1.0 = duo, 2.0 = finale
  uniform vec2 uPointer;

  uniform vec3 uBaseLight;
  uniform vec3 uBaseDark;
  uniform vec3 uBaseObsidian;

  uniform vec3 uHeroTeal;
  uniform vec3 uHeroSapphire;
  uniform vec3 uHeroIndigo;
  uniform vec3 uHeroMint;

  uniform vec3 uDark0;
  uniform vec3 uDark1;
  uniform vec3 uDark2;
  uniform vec3 uAura0;
  uniform vec3 uAura1;
  uniform vec3 uAura2;
  uniform vec3 uTint;

  // Compact branch-free 2D hash & smooth value noise (ultra-low ALU)
  float hash21(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
  }

  // Lightweight 2-octave fluid FBM (silky liquid currents, 4x faster than 3-stage simplex)
  float fbm2(vec2 p) {
    float v = 0.62 * vnoise(p);
    p = mat2(0.80, 0.60, -0.60, 0.80) * p * 1.92 + vec2(2.7, 1.4);
    v += 0.38 * vnoise(p);
    return v;
  }

  // Analytic Fresnel optical glass ring highlight (crisp specular rim + spectral bloom)
  vec2 glassRing(vec2 pos, vec2 center, vec2 scale, float radius, float thickness) {
    vec2 d = (pos - center) * scale;
    float dist = abs(length(d) - radius);
    float rim = exp(-(dist * dist) / max(thickness * thickness, 0.0001));
    float core = exp(-(dist * dist) / max(thickness * thickness * 0.14, 0.00005));
    return vec2(rim, core);
  }

  vec3 linearToSrgb(vec3 c) {
    vec3 clamped = max(c, vec3(0.0));
    vec3 lo = clamped * 12.92;
    vec3 hi = 1.055 * pow(clamped, vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), clamped));
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspectScale = vec2(max(uAspect, 0.72), 1.0);
    vec2 p = (uv - 0.5) * aspectScale;
    vec2 ptr = uPointer * 0.095;
    float t = uTime;

    // 2-octave domain-warped liquid currents
    vec2 q = vec2(
      fbm2(p * 1.35 + vec2(t * 0.085, -t * 0.055) + ptr * 0.42),
      fbm2(p * 1.35 + vec2(-t * 0.065, t * 0.09) + vec2(4.1, -2.6))
    );
    float f = fbm2(p * 1.65 + q * 0.85 + vec2(t * 0.06, -t * 0.045) - ptr * 0.32);

    // Analytic silky refractive caustic filaments
    float waveA = sin((p.x * 2.2 - p.y * 1.6) + f * 2.9 + q.x * 1.65 - t * 0.24);
    float waveB = sin((p.x * 1.4 + p.y * 2.35) - f * 2.45 + q.y * 1.85 + t * 0.19);
    float causticA = pow(clamp(1.0 - abs(waveA), 0.0001, 1.0), 5.4);
    float causticB = pow(clamp(1.0 - abs(waveB), 0.0001, 1.0), 6.6);
    float caustics = causticA * 0.64 + causticB * 0.40;

    vec3 col;

    if (uVariant < 0.5) {
      // ══════════════════ VARIANT 0: HERO (Light Alabaster <-> Dark Graphite) ══════════════════
      float topFade = smoothstep(0.02, 0.36, uv.y);

      // Left-upper CaptnAmbientAura pool (soft behind typography)
      vec2 leftCenter = vec2(-0.34 * aspectScale.x, 0.38) + ptr * 0.26;
      float poolLeft = exp(-dot(p - leftCenter, p - leftCenter) * 2.15);

      // Right sculptural mineral ribbon sweeping behind the 3 iPhones
      vec2 rightCenter = vec2(0.28 * aspectScale.x, 0.06) - ptr * 0.34;
      vec2 dr = (p - rightCenter) * vec2(0.84, 1.10);
      float poolRight = exp(-dot(dr, dr) * 1.65);

      // Diagonal optical silk ribbon
      float ribbonAxis = smoothstep(0.66, 0.0, abs((p.y - 0.06) - (p.x * 0.26) + f * 0.20));
      float rightBias = smoothstep(-0.35 * aspectScale.x, 0.48 * aspectScale.x, p.x);

      // Mineral color field (Teal -> Sapphire -> Indigo)
      float mineralMix1 = smoothstep(-0.45, 0.55, q.x * 0.72 + f * 0.52 + (uv.x - 0.42) * 0.9);
      float mineralMix2 = smoothstep(-0.25, 0.75, q.y * 0.64 + (uv.x - 0.52) * 1.15 - (uv.y - 0.55) * 0.55);
      vec3 mineralColor = mix(uHeroTeal, uHeroSapphire, mineralMix1);
      mineralColor = mix(mineralColor, uHeroIndigo, mineralMix2 * 0.78);

      // Analytical Fresnel Liquid Glass Torus-Arc + Aspheric Lens Catchlight (right phone stage)
      float desktopMask = smoothstep(0.92, 1.24, uAspect);
      vec2 arcCenter = vec2(0.31 * aspectScale.x, 0.03) + vec2(sin(t * 0.24) * 0.022, cos(t * 0.30) * 0.028) - ptr * 0.22;
      vec2 torusHalo = glassRing(p, arcCenter, vec2(0.94, 1.08), 0.31, 0.048);
      vec2 torusAngle = normalize((p - arcCenter) + vec2(0.0001));
      float fresnelArc = smoothstep(-0.35, 0.85, torusAngle.x * 0.65 + torusAngle.y * 0.76);
      float glassRim = (torusHalo.x * 0.32 + torusHalo.y * 0.78) * (0.45 + 0.55 * fresnelArc) * desktopMask * topFade;

      // Secondary delicate aspheric glass droplet highlight (upper-right outer perimeter)
      vec2 dropCenter = vec2(0.43 * aspectScale.x, 0.27) + vec2(cos(t * 0.27) * 0.018, sin(t * 0.22) * 0.024) - ptr * 0.28;
      vec2 dropHalo = glassRing(p, dropCenter, vec2(0.88, 1.14), 0.115, 0.024);
      float dropRim = (dropHalo.x * 0.26 + dropHalo.y * 0.62) * desktopMask * topFade;

      // Light mode: airy sunlit mineral veil over Warm Alabaster #F6F6F3
      float lightWash = (poolLeft * 0.14 + poolRight * 0.23 + ribbonAxis * (0.045 + rightBias * 0.09)) * topFade;
      vec3 lightCol = mix(uBaseLight, mineralColor, clamp(lightWash, 0.0, 0.30));

      // Pearl-aqua specular caustic bands & analytical glass Fresnel rim on Alabaster
      float lightCausticMask = (poolRight * 0.85 + poolLeft * 0.45 + ribbonAxis * 0.55) * topFade;
      vec3 pearlCaustic = mix(mineralColor, vec3(1.0), 0.62);
      lightCol = mix(lightCol, pearlCaustic, clamp(caustics * lightCausticMask * 0.34, 0.0, 0.24));
      vec3 lightGlassTint = mix(mix(uHeroTeal, uHeroIndigo, fresnelArc), vec3(1.0), 0.58);
      lightCol = mix(lightCol, lightGlassTint, clamp((glassRim * 0.28 + dropRim * 0.22), 0.0, 0.26));

      // Calm porcelain legibility cushion over left headline column in Light Mode
      float textCushion = smoothstep(0.56, 0.06, uv.x) * smoothstep(0.08, 0.78, uv.y);
      lightCol = mix(lightCol, uBaseLight, textCushion * 0.36);

      // Dark mode: deep Graphite Velvet #0B0C0F illuminated by Smoked Jewel waves
      vec3 darkJewel = mix(uDark0, uDark1, mineralMix1);
      darkJewel = mix(darkJewel, uDark2, mineralMix2 * 0.82);

      vec3 darkCol = uBaseDark;
      darkCol += darkJewel * (poolLeft * 0.62 + poolRight * 0.92 + ribbonAxis * 0.28) * topFade;
      darkCol += mineralColor * (poolRight * 0.20 + poolLeft * 0.12) * topFade;

      vec3 darkCausticTint = mix(uHeroMint, mix(uHeroSapphire, uHeroIndigo, mineralMix2), 0.52);
      darkCol += darkCausticTint * caustics * (poolRight * 0.28 + poolLeft * 0.14 + ribbonAxis * 0.14) * topFade;

      // Analytical Liquid Glass rim reflections in Dark Mode
      vec3 darkGlassRim = mix(uHeroMint, uHeroIndigo, 0.45 * (1.0 - fresnelArc));
      darkCol += mix(darkGlassRim, vec3(1.0), 0.35) * (glassRim * 0.24 + dropRim * 0.18);

      float zy = (uv.y - 0.96) * 2.8;
      float zenith = exp(-(zy * zy)) * (0.45 + 0.55 * poolRight);
      darkCol += vec3(0.18, 0.24, 0.30) * zenith * 0.12;
      darkCol = uBaseDark + (darkCol - uBaseDark) / (1.0 + max(darkCol - uBaseDark, 0.0) * 0.32);

      col = mix(lightCol, darkCol, uTheme);
    } else if (uVariant < 1.5) {
      // ══════════════════ VARIANT 1: DUO (Deep Smoked Obsidian Jewel Light Field) ══════════════════
      vec2 duoCenter = vec2(0.0, -0.06);
      vec2 c0 = vec2(-0.26 * aspectScale.x, 0.04) + ptr * 0.22;
      vec2 c1 = duoCenter - ptr * 0.14;
      vec2 c2 = vec2(0.28 * aspectScale.x, -0.10) - ptr * 0.24;

      float w0 = exp(-dot(p - c0, p - c0) * 3.0);
      float w1 = exp(-dot(p - c1, p - c1) * 2.35);
      float w2 = exp(-dot(p - c2, p - c2) * 2.95);

      float headerCalm = smoothstep(0.98, 0.60, uv.y);
      float stageFocus = exp(-dot((p - duoCenter) * vec2(0.95, 1.35), (p - duoCenter) * vec2(0.95, 1.35)) * 2.15);

      float silk = 0.62 + 0.38 * smoothstep(-0.6, 0.7, f + q.x * 0.42);
      vec3 jewelLight =
        uDark0 * w0 * 0.35 * silk +
        uDark1 * w1 * 0.26 * (0.75 + 0.25 * q.y) +
        uDark2 * w2 * 0.33 * silk;

      vec3 auraBlend = mix(uAura0, uAura1, smoothstep(-0.35, 0.40, p.x * 0.9 + q.x * 0.4));
      auraBlend = mix(auraBlend, uAura2, smoothstep(0.0, 0.70, p.x * 0.8 - q.y * 0.4));
      jewelLight += auraBlend * (stageFocus * 0.08 + (w0 + w2) * 0.024);

      // Sweeping curved analytical Optical Glass Ribbon gliding behind the Titanium Duo
      float ribbonCurve = sin(p.x * 2.35 + t * 0.18 + ptr.x * 0.8) * 0.11 + cos(p.x * 1.15 - t * 0.14) * 0.045 - 0.07;
      float ribbonDist = abs(p.y - ribbonCurve - f * 0.045);
      float ribbonBody = exp(-(ribbonDist * ribbonDist) / 0.0085) * stageFocus;
      float ribbonSpec = exp(-(ribbonDist * ribbonDist) / 0.00085) * stageFocus;
      vec3 ribbonTint = mix(uTint, vec3(1.0), 0.34);
      jewelLight += auraBlend * ribbonBody * 0.055 + ribbonTint * ribbonSpec * 0.085;

      // Delicate peripheral Fresnel orbital glass arc framing the Duo silhouette
      vec2 arcCenter = vec2(0.02, -0.05) - ptr * 0.12;
      vec2 orbitalArc = glassRing(p, arcCenter, vec2(0.76, 1.18), 0.46, 0.016);
      float arcFade = smoothstep(0.10, 0.38, uv.y) * smoothstep(0.92, 0.58, uv.y);
      jewelLight += mix(uAura0, vec3(1.0), 0.42) * (orbitalArc.x * 0.045 + orbitalArc.y * 0.075) * arcFade;

      // Silky horizontal caustic filaments behind the Duo (zero center vertical stripe)
      float hy = (p.y + 0.06 - f * 0.09) * 3.1;
      float horizontalBand = exp(-(hy * hy)) * stageFocus;
      vec3 causticColor = mix(auraBlend, vec3(1.0), 0.26);
      jewelLight += causticColor * caustics * (horizontalBand * 0.11 + stageFocus * 0.032);

      // Deep radial obsidian vignette keeping upper header & corners crisp
      float vignette = smoothstep(0.96, 0.18, length((uv - vec2(0.5, 0.44)) * vec2(1.22, 1.32)));
      jewelLight *= (0.30 + 0.70 * headerCalm) * vignette;

      col = uBaseObsidian + jewelLight / (1.0 + max(jewelLight, 0.0) * 1.15);
    } else {
      // ══════════════════ VARIANT 2: FINALE (Radial Aurora Jewel Caustic Bloom) ══════════════════
      vec3 stage = uBaseObsidian;

      vec2 center = vec2(0.0, 0.12) + ptr * 0.28;
      vec2 d = (p - center) * vec2(0.86, 1.04);
      float r = length(d);

      float radialRipple = sin(r * 7.6 - t * 0.40 + f * 2.4 + q.x * 1.3);
      float ringCaustic = pow(clamp(1.0 - abs(radialRipple), 0.0001, 1.0), 5.2) * exp(-r * 1.85);

      float coreBloom = exp(-r * r * 3.8);
      float midBloom = exp(-r * r * 1.55);
      float wideAura = exp(-r * r * 0.78);

      float angleMix = 0.5 + 0.5 * sin(atan(d.y, d.x + 0.0001) * 1.5 + t * 0.16 + q.y * 1.6);
      vec3 jewelMid = mix(uDark0, uDark1, angleMix);
      jewelMid = mix(jewelMid, uDark2, smoothstep(0.18, 0.78, r));

      vec3 auraBloom = mix(uAura0, uAura1, smoothstep(0.05, 0.48, r + q.x * 0.12));
      auraBloom = mix(auraBloom, uAura2, smoothstep(0.28, 0.82, r - q.y * 0.12));

      stage += jewelMid * wideAura * 0.88;
      stage += auraBloom * midBloom * 0.24;
      stage += mix(uAura0, vec3(1.0), 0.28) * coreBloom * 0.20;

      // Analytical Fresnel Liquid Glass Halo Rings cradling the Captain Medallion
      // (lower arc softened so closing headline & CTA button remain ultra-crisp)
      float upperArcMask = smoothstep(-0.34, 0.12, p.y - 0.02);
      vec2 innerHalo = glassRing(
        p,
        center + vec2(sin(t * 0.20) * 0.012, cos(t * 0.25) * 0.014),
        vec2(0.96, 1.02),
        0.34,
        0.022
      );
      vec2 outerHalo = glassRing(
        p,
        center + vec2(cos(t * 0.14) * 0.01, sin(t * 0.19) * 0.012),
        vec2(0.92, 1.04),
        0.50,
        0.009
      );
      vec3 haloColor = mix(uAura0, uAura2, 0.5 + 0.5 * sin(p.x * 2.5 + t * 0.2));
      stage += mix(haloColor, vec3(1.0), 0.48) * (innerHalo.x * 0.12 + innerHalo.y * 0.22) * upperArcMask;
      stage += mix(uTint, vec3(1.0), 0.55) * (outerHalo.x * 0.06 + outerHalo.y * 0.14) * upperArcMask;

      vec3 shimmerCol = mix(auraBloom, vec3(1.0), 0.40);
      stage += shimmerCol * (ringCaustic * 0.24 + caustics * midBloom * 0.18);

      stage = uBaseObsidian + (stage - uBaseObsidian) / (1.0 + max(stage - uBaseObsidian, 0.0) * 0.38);

      float vignette = smoothstep(1.22, 0.22, length((uv - 0.5) * vec2(1.15, 1.18)));
      col = mix(uBaseObsidian, stage, 0.22 + 0.78 * vignette);
    }

    // Encode linear -> sRGB and apply micro-dither to prevent 8-bit OLED banding
    vec3 srgb = linearToSrgb(col);
    float dither = (hash21(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 255.0;
    gl_FragColor = vec4(clamp(srgb + dither, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function readIsDarkTheme(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.getAttribute("data-theme") === "dark";
}

function clampUnit(value: number): number {
  return value < -1 ? -1 : value > 1 ? 1 : value;
}

export default function LiquidGlassCanvas({
  variant,
  palette = "aurora",
  className = "",
}: LiquidGlassCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetPaletteRef = useRef<LiquidGlassPalette>(palette);
  const onPaletteChangeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    targetPaletteRef.current = palette;
    onPaletteChangeRef.current?.();
  }, [palette]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;

    try {
      const attrs: WebGLContextAttributes = {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      };
      gl =
        (canvas.getContext("webgl2", attrs) as WebGL2RenderingContext | null) ??
        (canvas.getContext("webgl", attrs) as WebGLRenderingContext | null);
    } catch {
      gl = null;
    }

    if (!gl) return;

    // Compile ultra-light single-pass shader program
    let program: WebGLProgram | null = null;
    let vertexShader: WebGLShader | null = null;
    let fragmentShader: WebGLShader | null = null;
    let vertexBuffer: WebGLBuffer | null = null;

    try {
      vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
      fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
      if (!vertexShader || !fragmentShader) {
        if (vertexShader) gl.deleteShader(vertexShader);
        if (fragmentShader) gl.deleteShader(fragmentShader);
        return;
      }

      program = gl.createProgram();
      if (!program) {
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        return;
      }

      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        return;
      }

      vertexBuffer = gl.createBuffer();
      if (!vertexBuffer) {
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        return;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      // Single fullscreen triangle covering clip-space [-1, 1] with zero seam
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );

      gl.useProgram(program);
      const posLoc = gl.getAttribLocation(program, "aPos");
      if (posLoc >= 0) {
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      }

      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.BLEND);
      gl.disable(gl.CULL_FACE);
    } catch {
      return;
    }

    const uTime = gl.getUniformLocation(program, "uTime");
    const uAspect = gl.getUniformLocation(program, "uAspect");
    const uTheme = gl.getUniformLocation(program, "uTheme");
    const uVariant = gl.getUniformLocation(program, "uVariant");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uDark0 = gl.getUniformLocation(program, "uDark0");
    const uDark1 = gl.getUniformLocation(program, "uDark1");
    const uDark2 = gl.getUniformLocation(program, "uDark2");
    const uAura0 = gl.getUniformLocation(program, "uAura0");
    const uAura1 = gl.getUniformLocation(program, "uAura1");
    const uAura2 = gl.getUniformLocation(program, "uAura2");
    const uTint = gl.getUniformLocation(program, "uTint");

    // Upload static linear color constants once
    const setVec3 = (name: string, rgb: RgbTuple) => {
      if (!gl || !program) return;
      const loc = gl.getUniformLocation(program, name);
      if (loc) gl.uniform3f(loc, rgb[0], rgb[1], rgb[2]);
    };
    setVec3("uBaseLight", HERO_LIGHT_BASE);
    setVec3("uBaseDark", HERO_DARK_BASE);
    setVec3("uBaseObsidian", STAGE_OBSIDIAN_BASE);
    setVec3("uHeroTeal", HERO_MINERAL_TEAL);
    setVec3("uHeroSapphire", HERO_MINERAL_SAPPHIRE);
    setVec3("uHeroIndigo", HERO_MINERAL_INDIGO);
    setVec3("uHeroMint", HERO_MINT_SPECULAR);

    const variantId = variant === "hero" ? 0.0 : variant === "duo" ? 1.0 : 2.0;
    if (uVariant) gl.uniform1f(uVariant, variantId);

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = reduceMotionQuery.matches;

    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.pointerEvents = "none";
    canvas.style.opacity = reduceMotion ? "1" : "0";
    canvas.style.transition = reduceMotion
      ? "none"
      : "opacity 380ms cubic-bezier(0.22, 1, 0.36, 1)";
    container.appendChild(canvas);

    // Live linear RGB palette state (smoothly morphed when `palette` changes)
    const initialDef = PALETTE_DEFS[targetPaletteRef.current] ?? PALETTE_DEFS.aurora;
    const curDark0 = srgbToLinear(initialDef.dark0);
    const curDark1 = srgbToLinear(initialDef.dark1);
    const curDark2 = srgbToLinear(initialDef.dark2);
    const curAura0 = srgbToLinear(initialDef.aura0);
    const curAura1 = srgbToLinear(initialDef.aura1);
    const curAura2 = srgbToLinear(initialDef.aura2);
    const curTint = srgbToLinear(initialDef.tint);

    const tgtDark0: MutableRgb = [...curDark0];
    const tgtDark1: MutableRgb = [...curDark1];
    const tgtDark2: MutableRgb = [...curDark2];
    const tgtAura0: MutableRgb = [...curAura0];
    const tgtAura1: MutableRgb = [...curAura1];
    const tgtAura2: MutableRgb = [...curAura2];
    const tgtTint: MutableRgb = [...curTint];

    const syncTargetPalette = (snap = false) => {
      const def = PALETTE_DEFS[targetPaletteRef.current] ?? PALETTE_DEFS.aurora;
      setLinearFromSrgb(tgtDark0, def.dark0);
      setLinearFromSrgb(tgtDark1, def.dark1);
      setLinearFromSrgb(tgtDark2, def.dark2);
      setLinearFromSrgb(tgtAura0, def.aura0);
      setLinearFromSrgb(tgtAura1, def.aura1);
      setLinearFromSrgb(tgtAura2, def.aura2);
      setLinearFromSrgb(tgtTint, def.tint);
      if (snap) {
        copyRgb(curDark0, tgtDark0);
        copyRgb(curDark1, tgtDark1);
        copyRgb(curDark2, tgtDark2);
        copyRgb(curAura0, tgtAura0);
        copyRgb(curAura1, tgtAura1);
        copyRgb(curAura2, tgtAura2);
        copyRgb(curTint, tgtTint);
      }
    };

    let targetTheme = variant === "hero" ? (readIsDarkTheme() ? 1 : 0) : 1;
    let currentTheme = targetTheme;
    let viewportAspect = 1.6;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerCurrentX = 0;
    let pointerCurrentY = 0;

    let isVisible = false;
    let isPageHidden = document.hidden;
    let isScrolling = globalScrolling;
    let contextLost = false;
    let rafId = 0;
    let lastDrawNow = 0;
    let lastSimNow = performance.now();
    let boostUntil = 0; // 60fps morph boost window on palette / theme transitions
    let elapsed = 3.2;
    let revealed = reduceMotion;

    const CALM_FRAME_MS = 1000 / 30; // Calm 30fps ambient light drift
    const BOOST_FRAME_MS = 1000 / 60; // Silky 60fps during palette/theme morph

    const updateSize = (width: number, height: number) => {
      if (!gl || contextLost || width <= 0 || height <= 0) return;
      // Soft ambient optical backdrop needs max 1.0 DPR (4x–9x fewer fragment invocations)
      const dpr = Math.min(window.devicePixelRatio || 1, 1.0);
      const pixelW = Math.max(1, Math.round(width * dpr));
      const pixelH = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== pixelW || canvas.height !== pixelH) {
        canvas.width = pixelW;
        canvas.height = pixelH;
      }
      viewportAspect = width / height;
      gl.viewport(0, 0, pixelW, pixelH);
      if (uAspect) gl.uniform1f(uAspect, viewportAspect);
    };

    const advanceAndDraw = (dt: number, snap = false) => {
      if (!gl || contextLost) return;

      const paletteLerp = snap ? 1 : 1 - Math.exp(-5.2 * dt);
      const themeLerp = snap ? 1 : 1 - Math.exp(-6.5 * dt);
      const pointerLerp = snap ? 1 : 1 - Math.exp(-4.0 * dt);

      lerpRgb(curDark0, tgtDark0, paletteLerp);
      lerpRgb(curDark1, tgtDark1, paletteLerp);
      lerpRgb(curDark2, tgtDark2, paletteLerp);
      lerpRgb(curAura0, tgtAura0, paletteLerp);
      lerpRgb(curAura1, tgtAura1, paletteLerp);
      lerpRgb(curAura2, tgtAura2, paletteLerp);
      lerpRgb(curTint, tgtTint, paletteLerp);

      currentTheme += (targetTheme - currentTheme) * themeLerp;
      pointerCurrentX += (pointerTargetX - pointerCurrentX) * pointerLerp;
      pointerCurrentY += (pointerTargetY - pointerCurrentY) * pointerLerp;

      if (uTime) gl.uniform1f(uTime, elapsed);
      if (uTheme) gl.uniform1f(uTheme, currentTheme);
      if (uPointer) gl.uniform2f(uPointer, pointerCurrentX, pointerCurrentY);
      if (uDark0) gl.uniform3f(uDark0, curDark0[0], curDark0[1], curDark0[2]);
      if (uDark1) gl.uniform3f(uDark1, curDark1[0], curDark1[1], curDark1[2]);
      if (uDark2) gl.uniform3f(uDark2, curDark2[0], curDark2[1], curDark2[2]);
      if (uAura0) gl.uniform3f(uAura0, curAura0[0], curAura0[1], curAura0[2]);
      if (uAura1) gl.uniform3f(uAura1, curAura1[0], curAura1[1], curAura1[2]);
      if (uAura2) gl.uniform3f(uAura2, curAura2[0], curAura2[1], curAura2[2]);
      if (uTint) gl.uniform3f(uTint, curTint[0], curTint[1], curTint[2]);

      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!revealed) {
        revealed = true;
        canvas.style.opacity = "1";
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const canAnimate = () =>
      isVisible && !isPageHidden && !isScrolling && !reduceMotion && !contextLost;

    const tick = (now: number) => {
      rafId = 0;
      if (!canAnimate()) return;

      const minInterval = now < boostUntil ? BOOST_FRAME_MS : CALM_FRAME_MS;
      if (now - lastDrawNow >= minInterval - 1) {
        const dt = Math.min(Math.max((now - lastSimNow) / 1000, 0), 0.06);
        lastSimNow = now;
        lastDrawNow = now;
        elapsed += dt;
        advanceAndDraw(dt, false);
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !canAnimate()) return;
      const now = performance.now();
      lastSimNow = now;
      lastDrawNow = now - CALM_FRAME_MS;
      rafId = requestAnimationFrame(tick);
    };

    const triggerMorphBoost = () => {
      boostUntil = performance.now() + 650;
      if (reduceMotion) {
        advanceAndDraw(0, true);
      } else if (canAnimate()) {
        startLoop();
      }
    };

    // React cleanly when `palette` prop updates (e.g. Duo tab switches)
    onPaletteChangeRef.current = () => {
      syncTargetPalette(reduceMotion);
      triggerMorphBoost();
    };

    // Observe `data-theme` changes on <html> for Hero Light <-> Dark adaptation
    let themeObserver: MutationObserver | null = null;
    if (variant === "hero") {
      themeObserver = new MutationObserver(() => {
        targetTheme = readIsDarkTheme() ? 1 : 0;
        triggerMorphBoost();
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    }

    // Shared global scroll-aware pause: 0% GPU while scrolling
    const unsubscribeScroll = subscribeGlobalScroll((scrolling) => {
      isScrolling = scrolling;
      if (scrolling) {
        stopLoop();
      } else if (canAnimate()) {
        startLoop();
      }
    });

    // Off-screen GPU pause: 0% GPU while scrolled out of viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (reduceMotion) {
            advanceAndDraw(0, true);
          } else if (!isScrolling) {
            startLoop();
          }
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01, rootMargin: "40px 0px" },
    );
    intersectionObserver.observe(container);

    // Responsive sizing via ResizeObserver (zero synchronous mount reflow)
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      updateSize(width, height);
      if (reduceMotion || isVisible) {
        advanceAndDraw(0, reduceMotion);
      }
    });
    resizeObserver.observe(container);

    // Zero-reflow pointer parallax (normalized viewport coordinates, skipped while scrolling)
    const onPointerMove = (e: PointerEvent) => {
      if (
        e.pointerType !== "mouse" ||
        !isVisible ||
        isScrolling ||
        reduceMotion ||
        isPageHidden
      ) {
        return;
      }
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      pointerTargetX = clampUnit((e.clientX / vw) * 2 - 1);
      pointerTargetY = clampUnit(-((e.clientY / vh) * 2 - 1));
    };

    const onPointerLeave = () => {
      pointerTargetX = 0;
      pointerTargetY = 0;
    };

    const onVisibilityChange = () => {
      isPageHidden = document.hidden;
      if (isPageHidden) {
        stopLoop();
      } else if (canAnimate()) {
        startLoop();
      }
    };

    const onReduceMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        stopLoop();
        pointerTargetX = 0;
        pointerTargetY = 0;
        syncTargetPalette(true);
        advanceAndDraw(0, true);
      } else if (canAnimate()) {
        startLoop();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      stopLoop();
    };

    const onContextRestored = () => {
      contextLost = false;
      advanceAndDraw(0, reduceMotion);
      if (canAnimate()) {
        startLoop();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotionQuery.addEventListener("change", onReduceMotionChange);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    // Initial size & crisp first frame
    const initialW = container.clientWidth || window.innerWidth || 1;
    const initialH = container.clientHeight || window.innerHeight || 1;
    updateSize(initialW, initialH);
    syncTargetPalette(true);
    advanceAndDraw(0, true);

    return () => {
      onPaletteChangeRef.current = null;
      stopLoop();
      unsubscribeScroll();

      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      themeObserver?.disconnect();

      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotionQuery.removeEventListener("change", onReduceMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      if (gl && !contextLost) {
        if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
        if (program) gl.deleteProgram(program);
        if (vertexShader) gl.deleteShader(vertexShader);
        if (fragmentShader) gl.deleteShader(fragmentShader);
      }

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [variant]);

  const containerStyle =
    variant === "hero"
      ? {
          maskImage: "linear-gradient(180deg, #000 0%, #000 76%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, #000 0%, #000 76%, transparent 100%)",
        }
      : undefined;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-liquid-canvas={variant}
      className={`pointer-events-none overflow-hidden ${className || "absolute inset-0 h-full w-full"}`}
      style={containerStyle}
    />
  );
}
