"use client"

import { useEffect, useMemo, useRef } from "react";
import { TypeWriter } from "./animations/TypeWriter";
import { Pulse } from "./animations/Pulse";

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rgba(hex: string, a: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export const ARROW_PATHS: Record<string, string> = {
  straight: "M2 14 L78 14 L78 3 L118 30 L78 57 L78 46 L2 46 Z",
  rounded:
    "M10 14 L72 14 Q76 14 76 10 L76 7 Q76 2 80 4.5 L114 26 Q120 30 114 34 " +
    "L80 55.5 Q76 58 76 53 L76 50 Q76 46 72 46 L10 46 Q2 46 2 38 L2 22 Q2 14 10 14 Z",
  cat: "M2 16 L40 16 L48 3 L56 16 L62 16 L70 3 L78 16 L78 5 L116 30 L78 55 L78 44 L2 44 Z",
};

export const DIR_DEG: Record<string, number> = { right: 0, left: 180, down: 90, up: -90 };

// Gap between bracket and arrow edge for right/left orientations (in viewBox units × size).
export const ATTACH_GAP: Record<string, Record<string, number>> = {
  straight: { right: 11.5, left: 11.5, up: 0, down: 0 },
  rounded: { right: 11, left: 10, up: 0, down: 0 },
  cat: { right: 13.5, left: 11.5, up: 0, down: 0 },
};

export type ArrowShape = "straight" | "rounded" | "cat";
export type ArrowDir = "right" | "left" | "up" | "down";

export interface ChildSign {
  type?: "panel" | "arrow";
  text?: string;
  color: string;
  cable?: number;
  border?: number;
  size?: number;
  shape?: ArrowShape;
  dir?: ArrowDir;
  weight?: number;
  surface?: string;
}

export interface Sign {
  type?: "panel" | "arrow";
  color: string;
  text?: string;
  x?: number;
  cable?: number;
  border?: number;
  size?: number;
  depth?: number;
  child?: ChildSign;
  shape?: ArrowShape;
  dir?: ArrowDir;
  weight?: number;
  pulse?: boolean | 'sign' | 'text'
  pulseScale?: number
  pulseDuration?: number
  typewriter?: boolean
  typewriterSpeed?: number
  surface?: string
}

export interface ResolvedSign extends Sign {
  type: "panel" | "arrow";
  x: number;
  cable: number;
  size: number;
  depth: number;
  swing: { k: number; f: number; p: number };
  childSwing: { k: number; f: number; p: number } | null;
}

export interface NeonSignsProps {
  signs?: Sign[];
  amplitude?: number;
  speed?: number;
  seed?: number;
  surface?: string;
}

export function Cable({ length }: { length: number }) {
  return (
    <div
      style={{
        width: 2.5,
        height: length,
        background: "linear-gradient(180deg, #454060, #241D3E)",
        borderRadius: 2,
      }}
    />
  );
}

export function Bracket() {
  return (
    <div
      style={{
        width: 14,
        height: 5,
        background: "#2A2344",
        border: "1px solid #454060",
        borderRadius: 2,
        margin: "-1px 0",
      }}
    />
  );
}

export function PanelFace({
  text = "",
  color,
  border = 3,
  size = 1,
  pulse,
  pulseScale,
  pulseDuration,
  typewriter,
  typewriterSpeed,
  surface = "rgba(13,10,26,.78)",
}: {
  text?: string;
  color: string;
  border?: number;
  size?: number;
  pulse?: boolean | 'sign' | 'text'
  pulseScale?: number
  pulseDuration?: number
  typewriter?: boolean
  typewriterSpeed?: number
  surface?: string;
}) {
  const textContent = typewriter
    ? <TypeWriter text={text} speed={typewriterSpeed} />
    : text

  const finalText = pulse === 'text' || pulse === true
    ? <Pulse scale={pulseScale} duration={pulseDuration}>{textContent}</Pulse>
    : textContent

  return (
    <div
      style={{
        padding: `${Math.round(8 * size)}px ${Math.round(16 * size)}px`,
        border: `${border}px solid ${color}`,
        borderRadius: 10,
        color,
        fontFamily: "ui-monospace, 'JetBrains Mono', monospace",
        fontWeight: 500,
        fontSize: Math.round(15 * size),
        lineHeight: 1,
        letterSpacing: 1,
        background: surface,
        whiteSpace: "nowrap",
        boxShadow: `0 0 ${5 * border}px ${rgba(color, 0.4)}, 0 0 ${13 * border}px ${rgba(color, 0.18)}, inset 0 0 ${4 * border}px ${rgba(color, 0.24)}`,
        textShadow: `0 0 7px ${color}, 0 0 16px ${rgba(color, 0.55)}`,
      }}
    >
      {finalText}
    </div>
  );
}

export function ArrowFace({
  shape = "straight",
  dir = "right",
  color = "#FF6EC7",
  weight = 3,
  size = 1,
  text = "",
  surface = "rgba(13,10,26,.82)",
}: {
  shape?: ArrowShape;
  dir?: ArrowDir;
  color?: string;
  weight?: number;
  size?: number;
  text?: string;
  surface?: string;
}) {
  const vertical = dir === "up" || dir === "down";
  const tw = vertical ? 60 : 120;
  const th = vertical ? 120 : 60;
  const deg = DIR_DEG[dir] ?? 0;
  const showFace = shape === "cat" && !text;
  const gap = (ATTACH_GAP[shape]?.[dir] ?? 0) * size;

  return (
    <svg
      viewBox={`0 0 ${tw} ${th}`}
      width={Math.round(tw * size)}
      height={Math.round(th * size)}
      style={{ overflow: "visible", marginTop: -gap }}
      aria-hidden="true"
    >
      <g
        transform={`translate(${tw / 2} ${th / 2}) rotate(${deg}) translate(-60 -30)`}
        style={{
          filter: `drop-shadow(0 0 ${weight * 1.6}px ${rgba(color, 0.55)}) drop-shadow(0 0 ${weight * 4}px ${rgba(color, 0.22)})`,
        }}
      >
        <path
          d={ARROW_PATHS[shape] ?? ARROW_PATHS.straight}
          fill={surface}
          stroke={color}
          strokeWidth={weight}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {showFace && (
          <g stroke={color} strokeWidth="1.6" strokeLinecap="round" fill="none">
            <circle cx="52" cy="27" r="2.6" fill={color} stroke="none" />
            <circle cx="66" cy="27" r="2.6" fill={color} stroke="none" />
            <path d="M56 33 L62 33 L59 37 Z" fill={color} stroke="none" />
            <path d="M54 34 L42 31 M54 36 L42 39 M64 34 L75 31 M64 36 L75 39" />
          </g>
        )}
        {text && (
          <text
            x="39"
            y={shape === "cat" ? 32 : 31}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={color}
            style={{
              font: `500 ${text.length > 5 ? 12 : 15}px ui-monospace, monospace`,
              letterSpacing: 1,
            }}
          >
            {text}
          </text>
        )}
      </g>
    </svg>
  );
}

export function Face(props: Sign & { size?: number }) {
  const sign = props.type === "arrow" ? (
    <ArrowFace
      shape={props.shape}
      dir={props.dir}
      color={props.color}
      weight={props.weight}
      size={props.size}
      text={props.text}
      surface={props.surface}
    />
  ) : (
    <PanelFace
      text={props.text}
      color={props.color}
      border={props.border}
      size={props.size}
      pulse={props.pulse}
      pulseScale={props.pulseScale}
      pulseDuration={props.pulseDuration}
      typewriter={props.typewriter}
      typewriterSpeed={props.typewriterSpeed}
      surface={props.surface}
    />
  );

  return props.pulse === 'sign'
    ? <Pulse scale={props.pulseScale} duration={props.pulseDuration}>{sign}</Pulse>
    : sign
}