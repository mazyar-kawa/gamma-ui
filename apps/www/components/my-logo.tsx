"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"

import { MountedImage } from "@/components/mounted-image"

interface Props {
  className?: string
}

const MyLogo: React.FC<Props> = ({ className = "size-16" }) => {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const logoSrc =
    !mounted || resolvedTheme === "dark"
      ? "/gamma-ui-dark.svg"
      : "/gamma-ui-light.svg"

  return (
    <Link href="/" className="flex items-center">
      <MountedImage
        src={logoSrc}
        alt="gamma logo"
        width={500}
        height={500}
        className={className}
      />
      <span className="mr-4 hidden text-xl font-bold text-black sm:block dark:text-white">
        Gamma UI
      </span>
    </Link>
  )
}

export default MyLogo
