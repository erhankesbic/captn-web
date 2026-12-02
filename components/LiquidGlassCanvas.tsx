"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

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

interface PaletteDefinition {
  /** Smoked Editorial Jewel base tones (1:1 from CaptnGlass.swift `colors`) */
  dark0: RgbTuple;
  dark1: RgbTuple;
  dark2: RgbTuple;
  /** Luminous atmospheric mineral tones (1:1 from CaptnGlass.swift `auraColors`) */
  aura0: RgbTuple;
  aura1: RgbTuple;
  aura2: RgbTuple;
  /** Subtle tint for glass attenuation & Fresnel rim sheen */
  tint: RgbTuple;
}

/**
 * Exact Smoked Editorial Jewel & Mineral Aura RGB values calibrated 1:1 to
 * Captn/Design/CaptnGlass.swift (`CaptnAmbient`), converted to linear space
 * for physically accurate WebGL transmission & color-space output.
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

function srgbToLinearColor([r, g, b]: RgbTuple): THREE.Color {
  return new THREE.Color().setRGB(r, g, b, THREE.SRGBColorSpace);
}

/** Exact Captn Hero Mineral Palette (#089D85, #1E7BC9, #5E64D8) + surfaces */
const HERO_LIGHT_BASE = srgbToLinearColor([0xf6 / 255, 0xf6 / 255, 0xf3 / 255]); // #F6F6F3 Alabaster
const HERO_DARK_BASE = srgbToLinearColor([0x0b / 255, 0x0c / 255, 0x0f / 255]); // #0B0C0F Graphite Velvet
const STAGE_OBSIDIAN_BASE = srgbToLinearColor([0x07 / 255, 0x09 / 255, 0x0d / 255]); // #07090D Deep Smoked Obsidian

const HERO_MINERAL_TEAL = srgbToLinearColor([0x08 / 255, 0x9d / 255, 0x85 / 255]); // #089D85
const HERO_MINERAL_SAPPHIRE = srgbToLinearColor([0x1e / 255, 0x7b / 255, 0xc9 / 255]); // #1E7BC9
const HERO_MINERAL_INDIGO = srgbToLinearColor([0x5e / 255, 0x64 / 255, 0xd8 / 255]); // #5E64D8
const HERO_MINT_SPECULAR = srgbToLinearColor([0x28 / 255, 0xe8 / 255, 0xc4 / 255]); // #28E8C4

const LIGHT_GLASS_ATTENUATION = srgbToLinearColor([0.95, 0.99, 0.985]);
const DARK_GLASS_ATTENUATION = srgbToLinearColor([0.46, 0.92, 0.88]);

const BACKDROP_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BACKDROP_FRAGMENT_SHADER = /* glsl */ `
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

  // Compact 2D Simplex noise (Ashima / Gustavson)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
     -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  // Smooth 3-octave FBM (GPU-friendly for 120Hz fluidity)
  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.54;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      value += amp * snoise(p);
      p = rot * p * 1.94 + vec2(3.1, 1.7);
      amp *= 0.48;
    }
    return value;
  }

  // Subtle triangular screen-space dither to eliminate 8-bit OLED banding
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspectScale = vec2(max(uAspect, 0.72), 1.0);
    vec2 p = (uv - 0.5) * aspectScale;
    vec2 ptr = uPointer * 0.11;
    float t = uTime;

    // 2-stage silky liquid domain warp
    vec2 q = vec2(
      fbm(p * 1.18 + vec2(t * 0.085, -t * 0.055) + ptr * 0.45),
      fbm(p * 1.18 + vec2(-t * 0.065, t * 0.095) + vec2(4.2, -2.8))
    );
    float f = fbm(p * 1.48 + q * 1.25 + vec2(t * 0.06, -t * 0.045) - ptr * 0.35);

    // Analytic optical caustic filaments (silky refracted light ribbons)
    float waveA = sin((p.x * 2.25 - p.y * 1.65) + f * 3.15 + q.x * 1.85 - t * 0.24);
    float waveB = sin((p.x * 1.45 + p.y * 2.45) - f * 2.65 + q.y * 2.15 + t * 0.19);
    float causticA = pow(clamp(1.0 - abs(waveA), 0.0001, 1.0), 5.6);
    float causticB = pow(clamp(1.0 - abs(waveB), 0.0001, 1.0), 6.8);
    float caustics = causticA * 0.64 + causticB * 0.42;

    vec3 col;

    if (uVariant < 0.5) {
      // ══════════════════ VARIANT 0: HERO (Adaptive Light Alabaster ↔ Dark Graphite) ══════════════════
      float topFade = smoothstep(0.02, 0.36, uv.y);

      // Left-upper CaptnAmbientAura pool (soft behind typography)
      vec2 leftCenter = vec2(-0.34 * aspectScale.x, 0.38) + ptr * 0.28;
      float poolLeft = exp(-dot(p - leftCenter, p - leftCenter) * 2.15);

      // Right sculptural mineral ribbon sweeping behind the 3 iPhones & 3D glass lenses
      vec2 rightCenter = vec2(0.28 * aspectScale.x, 0.08) - ptr * 0.35;
      vec2 dr = (p - rightCenter) * vec2(0.82, 1.12);
      float poolRight = exp(-dot(dr, dr) * 1.68);

      // Sweeping diagonal optical silk ribbon
      float ribbonAxis = smoothstep(0.68, 0.0, abs((p.y - 0.06) - (p.x * 0.26) + f * 0.22));
      float rightBias = smoothstep(-0.35 * aspectScale.x, 0.48 * aspectScale.x, p.x);

      // Mineral color field (Teal -> Sapphire -> Indigo)
      float mineralMix1 = smoothstep(-0.45, 0.55, q.x * 0.72 + f * 0.55 + (uv.x - 0.42) * 0.9);
      float mineralMix2 = smoothstep(-0.25, 0.75, q.y * 0.65 + (uv.x - 0.52) * 1.15 - (uv.y - 0.55) * 0.55);
      vec3 mineralColor = mix(uHeroTeal, uHeroSapphire, mineralMix1);
      mineralColor = mix(mineralColor, uHeroIndigo, mineralMix2 * 0.78);

      // Light mode: airy sunlit mineral veil over Warm Alabaster #F6F6F3 (text stays razor-legible)
      float lightWash = (poolLeft * 0.14 + poolRight * 0.23 + ribbonAxis * (0.045 + rightBias * 0.09)) * topFade;
      vec3 lightCol = mix(uBaseLight, mineralColor, clamp(lightWash, 0.0, 0.30));

      // Delicate sunlit specular caustic bands on Alabaster (luminous pearl-aqua highlights)
      float lightCausticMask = (poolRight * 0.85 + poolLeft * 0.45 + ribbonAxis * 0.55) * topFade;
      vec3 pearlCaustic = mix(mineralColor, vec3(1.0), 0.62);
      lightCol = mix(lightCol, pearlCaustic, clamp(caustics * lightCausticMask * 0.34, 0.0, 0.24));

      // Extra calm porcelain legibility cushion over the left headline column in Light Mode
      float textCushion = smoothstep(0.56, 0.06, uv.x) * smoothstep(0.08, 0.78, uv.y);
      lightCol = mix(lightCol, uBaseLight, textCushion * 0.34);

      // Dark mode: deep Graphite Velvet #0B0C0F illuminated by luminous Smoked Jewel waves
      vec3 darkJewel = mix(uDark0, uDark1, mineralMix1);
      darkJewel = mix(darkJewel, uDark2, mineralMix2 * 0.82);

      vec3 darkCol = uBaseDark;
      darkCol += darkJewel * (poolLeft * 0.62 + poolRight * 0.92 + ribbonAxis * 0.28) * topFade;
      darkCol += mineralColor * (poolRight * 0.20 + poolLeft * 0.12) * topFade;

      // Silky specular caustic filaments in Dark Mode
      vec3 darkCausticTint = mix(uHeroMint, mix(uHeroSapphire, uHeroIndigo, mineralMix2), 0.52);
      darkCol += darkCausticTint * caustics * (poolRight * 0.28 + poolLeft * 0.14 + ribbonAxis * 0.14) * topFade;

      // Subtle upper studio sheen
      float zy = (uv.y - 0.96) * 2.8;
      float zenith = exp(-(zy * zy)) * (0.45 + 0.55 * poolRight);
      darkCol += vec3(0.18, 0.24, 0.30) * zenith * 0.12;
      darkCol = uBaseDark + (darkCol - uBaseDark) / (1.0 + max(darkCol - uBaseDark, 0.0) * 0.32);

      col = mix(lightCol, darkCol, uTheme);
    } else if (uVariant < 1.5) {
      // ══════════════════ VARIANT 1: DUO (Deep Smoked Obsidian Jewel Light Field) ══════════════════
      // Calibrated in linear space so corners & header stay true Smoked Obsidian (#07090D-#090B0F)
      // while jewel caustics glow cleanly at ~25-36% sRGB peak behind the Titanium iPhone Duo.
      vec3 stage = uBaseObsidian;

      // Focused Smoked Editorial Jewel pools positioned cleanly behind the unfolded Titanium Duo
      vec2 duoCenter = vec2(0.0, -0.06);
      vec2 c0 = vec2(-0.26 * aspectScale.x, 0.04) + ptr * 0.24;
      vec2 c1 = duoCenter - ptr * 0.16;
      vec2 c2 = vec2(0.28 * aspectScale.x, -0.10) - ptr * 0.26;

      float w0 = exp(-dot(p - c0, p - c0) * 3.1);
      float w1 = exp(-dot(p - c1, p - c1) * 2.4);
      float w2 = exp(-dot(p - c2, p - c2) * 3.0);

      // Keep upper header & kicker pill on calm, high-contrast Smoked Obsidian velvet
      float headerCalm = smoothstep(0.98, 0.60, uv.y);
      float stageFocus = exp(-dot((p - duoCenter) * vec2(0.95, 1.38), (p - duoCenter) * vec2(0.95, 1.38)) * 2.2);

      // Organic liquid silk modulation
      float silk = 0.62 + 0.38 * smoothstep(-0.6, 0.7, f + q.x * 0.45);
      vec3 jewelLight =
        uDark0 * w0 * 0.34 * silk +
        uDark1 * w1 * 0.26 * (0.75 + 0.25 * q.y) +
        uDark2 * w2 * 0.32 * silk;

      // Luminous Aura glow halos concentrated behind the Titanium Duo chassis
      vec3 auraBlend = mix(uAura0, uAura1, smoothstep(-0.35, 0.40, p.x * 0.9 + q.x * 0.4));
      auraBlend = mix(auraBlend, uAura2, smoothstep(0.0, 0.70, p.x * 0.8 - q.y * 0.4));
      jewelLight += auraBlend * (stageFocus * 0.075 + (w0 + w2) * 0.022);

      // Silky specular caustic filaments weaving subtly behind the Duo
      float hy = (p.y + 0.06 - f * 0.10) * 3.1;
      float horizontalBand = exp(-(hy * hy)) * stageFocus;
      vec3 causticColor = mix(auraBlend, vec3(1.0), 0.26);
      jewelLight += causticColor * caustics * (horizontalBand * 0.12 + stageFocus * 0.032);

      // Subtle center-hinge optical hairline light (echoing iPhone Duo fold axis)
      float hx = (uv.x - 0.5) * 10.5;
      float hingeGlow = exp(-(hx * hx)) * smoothstep(0.14, 0.46, uv.y) * smoothstep(0.76, 0.48, uv.y);
      jewelLight += mix(uAura0, vec3(1.0), 0.45) * hingeGlow * 0.022;

      // Subtle top-center studio key sheen (matching #watch & finale obsidian luxury)
      vec2 studioPos = vec2(0.18 * aspectScale.x, 0.22);
      float studioKey = exp(-dot(p - studioPos, p - studioPos) * 4.2);
      jewelLight += vec3(1.0) * studioKey * 0.014;

      // Apply calm header attenuation & deep radial obsidian vignette (0% corner washout)
      float vignette = smoothstep(0.96, 0.18, length((uv - vec2(0.5, 0.44)) * vec2(1.22, 1.32)));
      jewelLight *= (0.30 + 0.70 * headerCalm) * vignette;

      // Gentle photographic highlight rolloff so all 6 palettes remain equally smoked & cinematic
      stage = uBaseObsidian + jewelLight / (1.0 + max(jewelLight, 0.0) * 1.15);
      col = stage;
    } else {
      // ══════════════════ VARIANT 2: FINALE (Radial Aurora Jewel Caustic Bloom) ══════════════════
      vec3 stage = uBaseObsidian;

      // Center optical bloom behind the 3D Liquid Glass Captain Medallion
      vec2 center = vec2(0.0, 0.12) + ptr * 0.32;
      vec2 d = (p - center) * vec2(0.86, 1.04);
      float r = length(d);

      // Concentric yet organic liquid glass optical ripples
      float radialRipple = sin(r * 7.8 - t * 0.42 + f * 2.65 + q.x * 1.45);
      float ringCaustic = pow(clamp(1.0 - abs(radialRipple), 0.0001, 1.0), 5.2) * exp(-r * 1.85);

      float coreBloom = exp(-r * r * 3.8);
      float midBloom = exp(-r * r * 1.55);
      float wideAura = exp(-r * r * 0.78);

      // Angular liquid spectrum across Teal -> Sapphire -> Indigo
      float angleMix = 0.5 + 0.5 * sin(atan(d.y, d.x + 0.0001) * 1.5 + t * 0.16 + q.y * 1.8);
      vec3 jewelMid = mix(uDark0, uDark1, angleMix);
      jewelMid = mix(jewelMid, uDark2, smoothstep(0.18, 0.78, r));

      vec3 auraBloom = mix(uAura0, uAura1, smoothstep(0.05, 0.48, r + q.x * 0.12));
      auraBloom = mix(auraBloom, uAura2, smoothstep(0.28, 0.82, r - q.y * 0.12));

      stage += jewelMid * wideAura * 0.88;
      stage += auraBloom * midBloom * 0.24;
      stage += mix(uAura0, vec3(1.0), 0.28) * coreBloom * 0.20;

      // Delicate caustic bloom filaments & radial refractive ripples
      vec3 shimmerCol = mix(auraBloom, vec3(1.0), 0.40);
      stage += shimmerCol * (ringCaustic * 0.24 + caustics * midBloom * 0.19);

      // Gentle photographic rolloff
      stage = uBaseObsidian + (stage - uBaseObsidian) / (1.0 + max(stage - uBaseObsidian, 0.0) * 0.38);

      // Clean dark smoked obsidian outer frame
      float vignette = smoothstep(1.22, 0.22, length((uv - 0.5) * vec2(1.15, 1.18)));
      col = mix(uBaseObsidian, stage, 0.22 + 0.78 * vignette);
    }

    // Triangular micro-dither (eliminates dark gradient banding on Retina/OLED screens)
    float dither = (hash12(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 255.0;
    col = max(col + dither, 0.0);

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

/** Subtle grazing-angle Fresnel optical sheen for secondary glass filament rings & ribbons */
const FRESNEL_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vWorldY;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vec4 mvPos = viewMatrix * worldPos;
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vWorldY = worldPos.y;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRESNEL_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying float vWorldY;

  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uIntensity;
  uniform float uLowerFade;

  void main() {
    vec3 n = normalize(vNormalView);
    float ndotv = clamp(abs(dot(n, normalize(vViewDir))), 0.0, 1.0);
    float edge = max(1.0 - ndotv, 0.0001);
    float fresnel = pow(edge, 2.8);
    float rim = pow(edge, 5.5);

    vec3 col = mix(uColorA, uColorB, smoothstep(-0.6, 0.8, n.x + n.y * 0.5));
    col = mix(col, vec3(1.0), rim * 0.65);

    // Optional soft lower-arc attenuation so finale rings cradle top medallion without slicing lower text
    float verticalMask = mix(1.0, smoothstep(-1.65, 0.35, vWorldY), uLowerFade);
    float alpha = clamp((fresnel * 0.52 + rim * 0.62) * uIntensity * verticalMask, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

/** Create an organically sculpted aspheric glass droplet / condenser lens geometry */
function createOrganicDropletGeometry(radius: number): THREE.SphereGeometry {
  const geom = new THREE.SphereGeometry(radius, 56, 48);
  const pos = geom.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    // Ultra-smooth low-frequency meniscus modulation (liquid surface tension)
    const harmonic =
      1.0 +
      0.065 * Math.sin(n.x * 2.2 + n.y * 1.4) +
      0.045 * Math.cos(n.y * 2.5 - n.z * 1.8);
    v.multiplyScalar(harmonic);
    // Gentle oblate lens flattening
    v.x *= 1.16;
    v.y *= 0.88;
    v.z *= 0.56;
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  pos.needsUpdate = true;
  geom.computeVertexNormals();
  return geom;
}

/** Create a sweeping curved optical glass ribbon for the Duo dark stage */
function createOpticalRibbonGeometry(): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-4.6, -0.58, -0.45),
      new THREE.Vector3(-2.15, 0.52, 0.22),
      new THREE.Vector3(0.0, -0.14, 0.08),
      new THREE.Vector3(2.2, 0.46, -0.18),
      new THREE.Vector3(4.65, -0.44, -0.5),
    ],
    false,
    "centripetal",
    0.5,
  );
  const geom = new THREE.TubeGeometry(curve, 128, 0.24, 36, false);
  // Sculpt cross-section into an architectural flat-ovoid optical glass ribbon
  geom.scale(1.0, 0.72, 0.42);
  geom.computeVertexNormals();
  return geom;
}

function readIsDarkTheme(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.getAttribute("data-theme") === "dark";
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

    // Probe WebGL2 context cleanly BEFORE constructing THREE.WebGLRenderer
    // (Three.js r187 requires WebGL2; probing first avoids console errors in headless / GPU-less envs)
    const canvas = document.createElement("canvas");
    let gl: WebGL2RenderingContext | null = null;
    try {
      const attrs: WebGLContextAttributes = {
        alpha: true,
        antialias: true,
        depth: true,
        stencil: false,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false,
      };
      gl = canvas.getContext("webgl2", attrs) as WebGL2RenderingContext | null;
    } catch {
      gl = null;
    }

    if (!gl) return;

    let renderer: THREE.WebGLRenderer;
    let envRT: THREE.WebGLRenderTarget;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl,
        alpha: true,
        antialias: true,
        depth: true,
        stencil: false,
        powerPreference: "high-performance",
      });

      // Configure crisp PBR color management & Khronos Neutral Tone Mapping
      // (keeps Warm Alabaster #F6F6F3 pure through crystal glass while rolling off studio glints)
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = variant === "hero" ? 1.04 : 1.12;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

      // Studio RoomEnvironment PMREM for photorealistic Liquid Glass specular reflections
      const pmrem = new THREE.PMREMGenerator(renderer);
      pmrem.compileEquirectangularShader();
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.045);
      roomEnv.dispose();
      pmrem.dispose();
    } catch {
      return;
    }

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
      : "opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)";
    container.appendChild(canvas);

    // Track disposable GPU resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const scene = new THREE.Scene();
    scene.environment = envRT.texture;
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 0, 6.2);

    // Subtle directional studio catchlights
    const keyLight = new THREE.DirectionalLight(
      0xffffff,
      variant === "hero" ? (readIsDarkTheme() ? 1.2 : 0.78) : 1.35,
    );
    keyLight.position.set(-3.2, 4.4, 5.0);
    scene.add(keyLight);

    const initialDef = PALETTE_DEFS[targetPaletteRef.current];
    const rimLight = new THREE.DirectionalLight(
      srgbToLinearColor(initialDef.tint),
      variant === "hero" ? 0.52 : 1.12,
    );
    rimLight.position.set(4.2, -1.8, 3.6);
    scene.add(rimLight);

    // Live RGB palette uniforms (smoothly interpolated in real time when `palette` changes)
    const curDark0 = srgbToLinearColor(initialDef.dark0);
    const curDark1 = srgbToLinearColor(initialDef.dark1);
    const curDark2 = srgbToLinearColor(initialDef.dark2);
    const curAura0 = srgbToLinearColor(initialDef.aura0);
    const curAura1 = srgbToLinearColor(initialDef.aura1);
    const curAura2 = srgbToLinearColor(initialDef.aura2);
    const curTint = srgbToLinearColor(initialDef.tint);

    const tgtDark0 = curDark0.clone();
    const tgtDark1 = curDark1.clone();
    const tgtDark2 = curDark2.clone();
    const tgtAura0 = curAura0.clone();
    const tgtAura1 = curAura1.clone();
    const tgtAura2 = curAura2.clone();
    const tgtTint = curTint.clone();

    const syncTargetPalette = (snap = false) => {
      const def = PALETTE_DEFS[targetPaletteRef.current] ?? PALETTE_DEFS.aurora;
      tgtDark0.setRGB(def.dark0[0], def.dark0[1], def.dark0[2], THREE.SRGBColorSpace);
      tgtDark1.setRGB(def.dark1[0], def.dark1[1], def.dark1[2], THREE.SRGBColorSpace);
      tgtDark2.setRGB(def.dark2[0], def.dark2[1], def.dark2[2], THREE.SRGBColorSpace);
      tgtAura0.setRGB(def.aura0[0], def.aura0[1], def.aura0[2], THREE.SRGBColorSpace);
      tgtAura1.setRGB(def.aura1[0], def.aura1[1], def.aura1[2], THREE.SRGBColorSpace);
      tgtAura2.setRGB(def.aura2[0], def.aura2[1], def.aura2[2], THREE.SRGBColorSpace);
      tgtTint.setRGB(def.tint[0], def.tint[1], def.tint[2], THREE.SRGBColorSpace);
      if (snap) {
        curDark0.copy(tgtDark0);
        curDark1.copy(tgtDark1);
        curDark2.copy(tgtDark2);
        curAura0.copy(tgtAura0);
        curAura1.copy(tgtAura1);
        curAura2.copy(tgtAura2);
        curTint.copy(tgtTint);
      }
    };

    // Initial theme state (Hero adapts Light ↔ Dark via MutationObserver)
    let targetTheme = variant === "hero" ? (readIsDarkTheme() ? 1 : 0) : 1;
    let currentTheme = targetTheme;

    const variantId = variant === "hero" ? 0 : variant === "duo" ? 1 : 2;
    const backdropZ = -4.2;

    const backdropUniforms = {
      uTime: { value: 3.2 },
      uAspect: { value: 1.6 },
      uTheme: { value: currentTheme },
      uVariant: { value: variantId },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uBaseLight: { value: HERO_LIGHT_BASE.clone() },
      uBaseDark: { value: HERO_DARK_BASE.clone() },
      uBaseObsidian: { value: STAGE_OBSIDIAN_BASE.clone() },
      uHeroTeal: { value: HERO_MINERAL_TEAL.clone() },
      uHeroSapphire: { value: HERO_MINERAL_SAPPHIRE.clone() },
      uHeroIndigo: { value: HERO_MINERAL_INDIGO.clone() },
      uHeroMint: { value: HERO_MINT_SPECULAR.clone() },
      uDark0: { value: curDark0 },
      uDark1: { value: curDark1 },
      uDark2: { value: curDark2 },
      uAura0: { value: curAura0 },
      uAura1: { value: curAura1 },
      uAura2: { value: curAura2 },
    };

    // Opaque GLSL Optical Caustics plane at z = -4.2 so Three.js physical glass
    // objects refract the live flowing caustic waves through transmissionRenderTarget!
    const backdropGeo = new THREE.PlaneGeometry(1, 1);
    const backdropMat = new THREE.ShaderMaterial({
      vertexShader: BACKDROP_VERTEX_SHADER,
      fragmentShader: BACKDROP_FRAGMENT_SHADER,
      uniforms: backdropUniforms,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
      transparent: false,
    });
    geometries.push(backdropGeo);
    materials.push(backdropMat);

    const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    backdropMesh.position.set(0, 0, backdropZ);
    backdropMesh.renderOrder = -10;
    backdropMesh.frustumCulled = false;
    scene.add(backdropMesh);

    // ══════════════════ SCULPTED PHYSICAL LIQUID GLASS OBJECTS ══════════════════
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    const glassMaterials: THREE.MeshPhysicalMaterial[] = [];

    interface AnimatedPiece {
      mesh: THREE.Object3D;
      basePos: THREE.Vector3;
      mobilePos?: THREE.Vector3;
      baseRot: THREE.Euler;
      baseScale: THREE.Vector3;
      mobileScale?: number;
      driftAmp: THREE.Vector3;
      driftFreq: THREE.Vector3;
      rotAmp: THREE.Vector3;
      pointerWeight: number;
      phase: number;
      desktopOnly?: boolean;
    }

    const pieces: AnimatedPiece[] = [];

    const makePhysicalGlass = (opts?: {
      thickness?: number;
      roughness?: number;
      iridescence?: number;
      dispersion?: number;
      ior?: number;
    }) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0xffffff),
        transmission: 0.96,
        ior: opts?.ior ?? 1.48,
        thickness: opts?.thickness ?? 1.45,
        roughness: opts?.roughness ?? (variant === "hero" && currentTheme < 0.5 ? 0.072 : 0.05),
        metalness: 0.0,
        iridescence: opts?.iridescence ?? 0.42,
        iridescenceIOR: 1.32,
        iridescenceThicknessRange: [150, 420],
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        dispersion: opts?.dispersion ?? 0.32,
        specularIntensity: variant === "hero" && currentTheme < 0.5 ? 0.65 : 1.0,
        envMapIntensity: variant === "hero" ? (currentTheme > 0.5 ? 1.28 : 0.56) : 1.24,
        attenuationColor:
          variant === "hero"
            ? currentTheme > 0.5
              ? DARK_GLASS_ATTENUATION.clone()
              : LIGHT_GLASS_ATTENUATION.clone()
            : curTint.clone().lerp(new THREE.Color(0xffffff), 0.38),
        attenuationDistance: variant === "hero" ? 5.6 : 3.6,
      });
      materials.push(mat);
      glassMaterials.push(mat);
      return mat;
    };

    const makeFresnelSheen = (intensity: number, lowerFade = 0) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: FRESNEL_VERTEX_SHADER,
        fragmentShader: FRESNEL_FRAGMENT_SHADER,
        uniforms: {
          uColorA: { value: curAura0 },
          uColorB: { value: curAura2 },
          uIntensity: { value: intensity },
          uLowerFade: { value: lowerFade },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
      });
      materials.push(mat);
      return mat;
    };

    if (variant === "hero") {
      // 1) Primary architectural Liquid Glass Torus-Lens (strictly framing right phone stage on
      //    desktop; tucked cleanly behind the lower phone on <1024px so text/bullets stay 100% clear)
      const torusGeo = new THREE.TorusGeometry(1.12, 0.22, 56, 144);
      geometries.push(torusGeo);
      const torusMat = makePhysicalGlass({
        thickness: 1.35,
        roughness: 0.06,
        iridescence: 0.4,
        dispersion: 0.3,
      });
      const torusMesh = new THREE.Mesh(torusGeo, torusMat);
      sculptureGroup.add(torusMesh);
      pieces.push({
        mesh: torusMesh,
        basePos: new THREE.Vector3(2.38, 0.16, -1.15),
        mobilePos: new THREE.Vector3(0.08, -1.18, -1.45),
        baseRot: new THREE.Euler(0.44, -0.36, 0.24),
        baseScale: new THREE.Vector3(1.06, 0.94, 0.68),
        mobileScale: 0.64,
        driftAmp: new THREE.Vector3(0.05, 0.09, 0.03),
        driftFreq: new THREE.Vector3(0.24, 0.31, 0.19),
        rotAmp: new THREE.Vector3(0.05, 0.07, 0.04),
        pointerWeight: 0.16,
        phase: 0.4,
      });

      // 2) Sculpted Aspheric Liquid Glass Droplet (upper-right outer phone stage perimeter; desktop only)
      const dropletGeo = createOrganicDropletGeometry(0.58);
      geometries.push(dropletGeo);
      const dropletMat = makePhysicalGlass({
        thickness: 1.45,
        roughness: 0.055,
        iridescence: 0.44,
        dispersion: 0.34,
      });
      const dropletMesh = new THREE.Mesh(dropletGeo, dropletMat);
      sculptureGroup.add(dropletMesh);
      pieces.push({
        mesh: dropletMesh,
        basePos: new THREE.Vector3(3.32, 1.32, -1.78),
        baseRot: new THREE.Euler(-0.26, 0.42, 0.3),
        baseScale: new THREE.Vector3(1.0, 1.0, 1.0),
        driftAmp: new THREE.Vector3(0.06, 0.08, 0.04),
        driftFreq: new THREE.Vector3(0.29, 0.23, 0.17),
        rotAmp: new THREE.Vector3(0.05, 0.07, 0.04),
        pointerWeight: 0.18,
        phase: 2.1,
        desktopOnly: true,
      });
    } else if (variant === "duo") {
      // 1) Translucent Sculpted Refractive Glass Ribbon gliding cleanly behind the Titanium Duo
      const ribbonGeo = createOpticalRibbonGeometry();
      geometries.push(ribbonGeo);
      const ribbonGlassMat = makePhysicalGlass({
        thickness: 1.25,
        roughness: 0.055,
        iridescence: 0.48,
        dispersion: 0.36,
      });
      const ribbonGroup = new THREE.Group();
      const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonGlassMat);
      ribbonGroup.add(ribbonMesh);

      // Subtle grazing Fresnel specular rim layered seamlessly over the ribbon
      const ribbonFresnelMat = makeFresnelSheen(0.24);
      const ribbonRim = new THREE.Mesh(ribbonGeo, ribbonFresnelMat);
      ribbonRim.scale.setScalar(1.008);
      ribbonGroup.add(ribbonRim);

      sculptureGroup.add(ribbonGroup);
      pieces.push({
        mesh: ribbonGroup,
        basePos: new THREE.Vector3(0, -0.18, -1.6),
        baseRot: new THREE.Euler(0.14, 0.04, -0.05),
        baseScale: new THREE.Vector3(1.0, 1.0, 1.0),
        driftAmp: new THREE.Vector3(0.05, 0.07, 0.03),
        driftFreq: new THREE.Vector3(0.18, 0.24, 0.14),
        rotAmp: new THREE.Vector3(0.04, 0.05, 0.025),
        pointerWeight: 0.11,
        phase: 0.8,
      });

      // 2) Delicate peripheral optical glass arc framing the Duo silhouette
      const arcGeo = new THREE.TorusGeometry(2.38, 0.048, 40, 144);
      geometries.push(arcGeo);
      const arcMat = makeFresnelSheen(0.18);
      const arcMesh = new THREE.Mesh(arcGeo, arcMat);
      sculptureGroup.add(arcMesh);
      pieces.push({
        mesh: arcMesh,
        basePos: new THREE.Vector3(0.12, -0.14, -2.2),
        baseRot: new THREE.Euler(0.68, -0.26, 0.16),
        baseScale: new THREE.Vector3(1.26, 0.86, 1.0),
        driftAmp: new THREE.Vector3(0.04, 0.05, 0.02),
        driftFreq: new THREE.Vector3(0.15, 0.2, 0.12),
        rotAmp: new THREE.Vector3(0.03, 0.04, 0.025),
        pointerWeight: 0.08,
        phase: 2.6,
      });
    } else {
      // 1) Expansive Floating Liquid Glass Halo Ring (~26% larger radius + softened lower arc)
      //    framing the 3D Captain Medallion & closing headline without cutting across body text
      const haloGeo = new THREE.TorusGeometry(1.94, 0.095, 56, 168);
      geometries.push(haloGeo);
      const haloMat = makePhysicalGlass({
        ior: 1.5,
        thickness: 1.35,
        roughness: 0.045,
        iridescence: 0.56,
        dispersion: 0.4,
      });
      const haloGroup = new THREE.Group();
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloGroup.add(haloMesh);

      const haloFresnelMat = makeFresnelSheen(0.32, 0.85);
      const haloRim = new THREE.Mesh(haloGeo, haloFresnelMat);
      haloRim.scale.setScalar(1.01);
      haloGroup.add(haloRim);

      sculptureGroup.add(haloGroup);
      pieces.push({
        mesh: haloGroup,
        basePos: new THREE.Vector3(0, 0.08, -1.25),
        mobilePos: new THREE.Vector3(0, 0.24, -1.65),
        baseRot: new THREE.Euler(0.36, -0.16, 0.12),
        baseScale: new THREE.Vector3(1.06, 1.02, 1.0),
        mobileScale: 0.92,
        driftAmp: new THREE.Vector3(0.04, 0.06, 0.03),
        driftFreq: new THREE.Vector3(0.2, 0.26, 0.16),
        rotAmp: new THREE.Vector3(0.045, 0.06, 0.035),
        pointerWeight: 0.14,
        phase: 0.6,
      });

      // 2) Secondary razor-fine outer orbital glass filament ring (wide architectural bezel)
      const outerGeo = new THREE.TorusGeometry(2.78, 0.024, 32, 168);
      geometries.push(outerGeo);
      const outerMat = makeFresnelSheen(0.28, 0.78);
      const outerMesh = new THREE.Mesh(outerGeo, outerMat);
      sculptureGroup.add(outerMesh);
      pieces.push({
        mesh: outerMesh,
        basePos: new THREE.Vector3(0, 0.06, -1.85),
        mobilePos: new THREE.Vector3(0, 0.18, -2.1),
        baseRot: new THREE.Euler(-0.34, 0.22, -0.18),
        baseScale: new THREE.Vector3(1.08, 1.0, 1.0),
        mobileScale: 0.88,
        driftAmp: new THREE.Vector3(0.03, 0.04, 0.02),
        driftFreq: new THREE.Vector3(0.14, 0.19, 0.11),
        rotAmp: new THREE.Vector3(0.035, 0.045, 0.03),
        pointerWeight: 0.1,
        phase: 3.1,
      });
    }

    // ══════════════════ RESPONSIVE LAYOUT & RESIZE OBSERVER ══════════════════
    let viewportAspect = 1.6;
    let viewportWidth = 1280;

    const getPieceOrigin = (piece: AnimatedPiece): THREE.Vector3 => {
      if (piece.mobilePos && viewportWidth < 1024) {
        return piece.mobilePos;
      }
      return piece.basePos;
    };

    const updateLayout = (width: number, height: number) => {
      if (width <= 0 || height <= 0) return;
      viewportWidth = width;
      viewportAspect = width / height;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);

      camera.aspect = viewportAspect;
      camera.updateProjectionMatrix();

      // Exact frustum sizing for the backdrop plane at backdropZ (+8% margin for camera parallax)
      const dist = camera.position.z - backdropZ;
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const planeH = 2 * Math.tan(vFovRad / 2) * dist * 1.08;
      const planeW = planeH * viewportAspect;
      backdropMesh.scale.set(planeW, planeH, 1);
      backdropUniforms.uAspect.value = viewportAspect;

      // Adapt sculpture framing gracefully between stacked mobile (<1024px) & 2-col desktop
      const isStacked = viewportWidth < 1024;
      const narrowFactor = THREE.MathUtils.clamp((viewportAspect - 0.55) / 0.85, 0, 1);
      const xSpread = isStacked ? 1.0 : THREE.MathUtils.lerp(0.76, 1.0, narrowFactor);
      const globalScale = THREE.MathUtils.lerp(0.72, 1.0, narrowFactor);

      for (const piece of pieces) {
        const isHidden = Boolean(piece.desktopOnly && isStacked);
        piece.mesh.visible = !isHidden;
        const scaleMult = isStacked && piece.mobileScale ? piece.mobileScale : globalScale;
        piece.mesh.scale.copy(piece.baseScale).multiplyScalar(scaleMult);
        const origin = getPieceOrigin(piece);
        piece.mesh.position.set(origin.x * xSpread, origin.y, origin.z);
      }
    };

    const initialRect = container.getBoundingClientRect();
    updateLayout(initialRect.width || 1, initialRect.height || 1);

    // ══════════════════ MOTION, POINTER, THEME & VISIBILITY STATE ══════════════════
    let isVisible = true;
    let isPageHidden = document.hidden;
    let contextLost = false;
    let rafId = 0;
    let lastNow = performance.now();
    let elapsed = 3.2; // Balanced non-zero starting phase for static reduced-motion frames
    let revealed = reduceMotion;

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    const tmpColor = new THREE.Color();

    const applySceneState = (dt: number, snap = false) => {
      const paletteLerp = snap ? 1 : 1 - Math.exp(-3.8 * dt);
      const themeLerp = snap ? 1 : 1 - Math.exp(-5.5 * dt);
      const pointerLerp = snap ? 1 : 1 - Math.exp(-3.2 * dt);

      curDark0.lerp(tgtDark0, paletteLerp);
      curDark1.lerp(tgtDark1, paletteLerp);
      curDark2.lerp(tgtDark2, paletteLerp);
      curAura0.lerp(tgtAura0, paletteLerp);
      curAura1.lerp(tgtAura1, paletteLerp);
      curAura2.lerp(tgtAura2, paletteLerp);
      curTint.lerp(tgtTint, paletteLerp);

      currentTheme += (targetTheme - currentTheme) * themeLerp;
      backdropUniforms.uTheme.value = currentTheme;
      backdropUniforms.uTime.value = elapsed;

      pointerCurrent.lerp(pointerTarget, pointerLerp);
      backdropUniforms.uPointer.value.copy(pointerCurrent);

      // Update studio rim light & physical glass material theme/palette response
      rimLight.color.copy(curTint);
      if (variant === "hero") {
        keyLight.intensity = THREE.MathUtils.lerp(0.76, 1.24, currentTheme);
        rimLight.intensity = THREE.MathUtils.lerp(0.42, 1.22, currentTheme);
        tmpColor.copy(LIGHT_GLASS_ATTENUATION).lerp(DARK_GLASS_ATTENUATION, currentTheme);
        const envIntensity = THREE.MathUtils.lerp(0.56, 1.28, currentTheme);
        const specIntensity = THREE.MathUtils.lerp(0.64, 1.0, currentTheme);
        const heroRoughness = THREE.MathUtils.lerp(0.074, 0.048, currentTheme);
        for (const mat of glassMaterials) {
          mat.envMapIntensity = envIntensity;
          mat.specularIntensity = specIntensity;
          mat.roughness = heroRoughness;
          mat.attenuationColor.copy(tmpColor);
        }
      } else {
        tmpColor.copy(curTint).lerp(new THREE.Color(0xffffff), 0.36);
        for (const mat of glassMaterials) {
          mat.attenuationColor.copy(tmpColor);
        }
      }

      // Subtle camera parallax (never exposes backdrop edges thanks to 8% frustum margin)
      camera.position.x = pointerCurrent.x * 0.14;
      camera.position.y = pointerCurrent.y * 0.09;
      camera.lookAt(0, 0, -1.2);

      // Whisper-smooth floating drift + silky cursor tilt on optical glass sculptures
      const isStacked = viewportWidth < 1024;
      const narrowFactor = THREE.MathUtils.clamp((viewportAspect - 0.55) / 0.85, 0, 1);
      const xSpread = isStacked ? 1.0 : THREE.MathUtils.lerp(0.76, 1.0, narrowFactor);

      for (const piece of pieces) {
        if (!piece.mesh.visible) continue;
        const origin = getPieceOrigin(piece);
        const pTime = elapsed + piece.phase;
        piece.mesh.position.set(
          origin.x * xSpread + Math.sin(pTime * piece.driftFreq.x) * piece.driftAmp.x,
          origin.y + Math.cos(pTime * piece.driftFreq.y) * piece.driftAmp.y,
          origin.z + Math.sin(pTime * piece.driftFreq.z) * piece.driftAmp.z,
        );
        piece.mesh.rotation.set(
          piece.baseRot.x +
            Math.sin(pTime * 0.22) * piece.rotAmp.x -
            pointerCurrent.y * piece.pointerWeight,
          piece.baseRot.y +
            Math.cos(pTime * 0.19) * piece.rotAmp.y +
            pointerCurrent.x * piece.pointerWeight,
          piece.baseRot.z + Math.sin(pTime * 0.15) * piece.rotAmp.z,
        );
      }
    };

    const renderFrame = () => {
      if (contextLost) return;
      renderer.render(scene, camera);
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

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || isPageHidden || reduceMotion || contextLost) return;

      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      elapsed += dt;

      applySceneState(dt, false);
      renderFrame();

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId || !isVisible || isPageHidden || reduceMotion || contextLost) return;
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    // React cleanly when `palette` prop updates
    onPaletteChangeRef.current = () => {
      syncTargetPalette(reduceMotion);
      if (reduceMotion) {
        applySceneState(0, true);
        renderFrame();
      }
    };

    // Observe `data-theme` changes on <html> for Hero Light ↔ Dark adaptation
    let themeObserver: MutationObserver | null = null;
    if (variant === "hero") {
      themeObserver = new MutationObserver(() => {
        targetTheme = readIsDarkTheme() ? 1 : 0;
        if (reduceMotion) {
          applySceneState(0, true);
          renderFrame();
        }
      });
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
    }

    // Off-screen GPU pause: 0% GPU while scrolled out of the viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (reduceMotion) {
            applySceneState(0, true);
            renderFrame();
          } else {
            startLoop();
          }
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    // Responsive sizing via ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      updateLayout(width, height);
      if (reduceMotion || isVisible) {
        applySceneState(0, reduceMotion);
        renderFrame();
      }
    });
    resizeObserver.observe(container);

    // Silky pointer parallax (passive, zero-cost when scrolled off-screen or reduced motion)
    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || reduceMotion || isPageHidden) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerTarget.set(
        THREE.MathUtils.clamp(nx, -1, 1),
        THREE.MathUtils.clamp(ny, -1, 1),
      );
    };

    const onPointerLeave = () => {
      pointerTarget.set(0, 0);
    };

    const onVisibilityChange = () => {
      isPageHidden = document.hidden;
      if (isPageHidden) {
        stopLoop();
      } else if (isVisible && !reduceMotion) {
        startLoop();
      }
    };

    const onReduceMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        stopLoop();
        pointerTarget.set(0, 0);
        syncTargetPalette(true);
        applySceneState(0, true);
        renderFrame();
      } else if (isVisible && !isPageHidden) {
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
      applySceneState(0, reduceMotion);
      renderFrame();
      if (isVisible && !reduceMotion && !isPageHidden) {
        startLoop();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotionQuery.addEventListener("change", onReduceMotionChange);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);

    // Render initial crisp frame immediately (and start animation loop unless reduced-motion)
    syncTargetPalette(true);
    applySceneState(0, true);
    renderFrame();
    if (!reduceMotion && !isPageHidden) {
      startLoop();
    }

    return () => {
      onPaletteChangeRef.current = null;
      stopLoop();

      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      themeObserver?.disconnect();

      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotionQuery.removeEventListener("change", onReduceMotionChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);

      for (const geom of geometries) geom.dispose();
      for (const mat of materials) mat.dispose();
      envRT.dispose();
      renderer.dispose();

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
