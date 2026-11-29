"use client"

import { useEffect, useRef, type CSSProperties } from "react"

import {
  createSpectralTiles,
  LIGHT_PRESETS,
  PRESETS,
  type SpectralTilesColors,
  type SpectralTilesHover,
  type SpectralTilesInstance,
  type SpectralTilesLight,
  type SpectralTilesOptions,
} from "./engine"

export type SpectralTilesPreset = keyof typeof PRESETS

export interface SpectralTilesProps {
  className?: string
  style?: CSSProperties
  /** Start from a named colour preset ("spectral", "violet", "emerald", "ember", "ice", "rose"). */
  preset?: SpectralTilesPreset
  /** "light" switches to the preset's light palette and light-surface shading. */
  mode?: "dark" | "light"
  /** Override any individual shade (hex). Merged on top of the preset. */
  colors?: Partial<SpectralTilesColors>
  intensity?: number
  speed?: number
  tileSize?: number
  gap?: number
  radius?: number
  thickness?: number
  lights?: SpectralTilesLight[]
  drift?: number
  falloff?: number
  mouseInfluence?: number
  /** Hover settings, or false to turn the hover lift off. */
  hover?: Partial<SpectralTilesHover> | false
  maxDpr?: number
  paused?: boolean
  /** Anything rendered on top of the canvas (headline, CTA…). */
  children?: React.ReactNode
}

function toOptions(p: SpectralTilesProps): Partial<SpectralTilesOptions> {
  const o: Partial<SpectralTilesOptions> = {}
  const palette = p.mode === "light" ? LIGHT_PRESETS : PRESETS
  o.colors = { ...palette[p.preset ?? "spectral"], ...(p.colors ?? {}) }
  o.mode = p.mode ?? "dark"
  if (p.intensity !== undefined) o.intensity = p.intensity
  if (p.speed !== undefined) o.speed = p.speed
  if (p.tileSize !== undefined) o.tileSize = p.tileSize
  if (p.gap !== undefined) o.gap = p.gap
  if (p.radius !== undefined) o.radius = p.radius
  if (p.thickness !== undefined) o.thickness = p.thickness
  if (p.lights !== undefined) o.lights = p.lights
  if (p.drift !== undefined) o.drift = p.drift
  if (p.falloff !== undefined) o.falloff = p.falloff
  if (p.mouseInfluence !== undefined) o.mouseInfluence = p.mouseInfluence
  if (p.hover !== undefined) o.hover = p.hover as SpectralTilesOptions["hover"]
  if (p.maxDpr !== undefined) o.maxDpr = p.maxDpr
  if (p.paused !== undefined) o.paused = p.paused
  return o
}

export default function SpectralTiles(props: SpectralTilesProps) {
  const { className, style, children } = props
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const instRef = useRef<SpectralTilesInstance | null>(null)

  // Serialise the options so effects only fire when a value actually changes.
  const optionsKey = JSON.stringify(toOptions(props))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const initial = JSON.parse(optionsKey) as Partial<SpectralTilesOptions>
    if (reduce) initial.speed = 0
    instRef.current = createSpectralTiles(canvas, initial)
    return () => {
      instRef.current?.destroy()
      instRef.current = null
    }
  }, [])

  useEffect(() => {
    instRef.current?.setOptions(JSON.parse(optionsKey))
  }, [optionsKey])

  return (
    <div
      className={className}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
          touchAction: "pan-y",
        }}
      />
      {children ? (
        <div
          style={{
            position: "relative",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          {children}
        </div>
      ) : null}
    </div>
  )
}

export { PRESETS, LIGHT_PRESETS }
export type { SpectralTilesColors, SpectralTilesLight, SpectralTilesHover }
