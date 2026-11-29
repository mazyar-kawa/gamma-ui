import Image from "next/image"
import Link from "next/link"
import { IconArrowUpRight } from "@tabler/icons-react"

import { SHOWCASE_TYPE_LABELS, type ShowcaseProject } from "@/config/showcase"
import { cn } from "@/lib/utils"

export function ShowcaseCard({
  project,
  isFeatured = false,
  className,
}: ShowcaseCardProps) {
  return (
    <div className={cn("group relative", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 -bottom-3 h-24 rounded-full bg-[#1a38e6]/35 opacity-0 blur-3xl transition-opacity duration-300 ease-out group-hover:opacity-100 dark:bg-[#1a38e6]/50"
      />
      <Link
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-card focus-visible:ring-ring focus-visible:ring-offset-background relative flex h-full flex-col rounded-[20px] border border-transparent p-2 shadow-[0_0_0_1px_var(--border),0_1px_2px_rgba(0,0,0,0.04)] outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        <div className="bg-muted relative aspect-[2984/1644] overflow-hidden rounded-xl outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes={
              isFeatured
                ? "(min-width: 1280px) 1216px, 100vw"
                : "(min-width: 768px) 50vw, 100vw"
            }
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex items-end justify-between gap-4 px-2 pt-3 pb-1.5">
          <div className="min-w-0">
            <p
              className={cn(
                "text-foreground truncate font-semibold",
                isFeatured && "text-lg"
              )}
            >
              {project.name}
            </p>
            <p className="text-muted-foreground text-sm">
              {SHOWCASE_TYPE_LABELS[project.type]}
            </p>
          </div>
          <span className="text-muted-foreground group-hover:text-foreground flex shrink-0 items-center gap-1 text-sm transition-colors duration-150">
            {getHostname(project.href)}
            <IconArrowUpRight className="size-4" stroke={1.75} aria-hidden />
          </span>
        </div>
      </Link>
    </div>
  )
}

function getHostname(href: string) {
  return new URL(href).hostname.replace(/^www\./, "")
}

interface ShowcaseCardProps {
  project: ShowcaseProject
  isFeatured?: boolean
  className?: string
}
