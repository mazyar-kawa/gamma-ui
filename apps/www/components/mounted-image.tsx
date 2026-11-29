"use client"

import { useEffect, useState, type ComponentProps } from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

type MountedImageProps = ComponentProps<typeof Image>

/** Renders Next/Image only after mount to avoid hydration noise from DOM-mutating extensions. */
export function MountedImage({ className, ...props }: MountedImageProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    if (props.fill) {
      return (
        <span aria-hidden className={cn("absolute inset-0 block", className)} />
      )
    }

    const w = typeof props.width === "number" ? props.width : 16
    const h = typeof props.height === "number" ? props.height : 16

    return (
      <span
        aria-hidden
        className={cn("inline-block shrink-0", className)}
        style={{ width: w, height: h }}
      />
    )
  }

  return <Image className={className} {...props} />
}
