"use client"

import { IconCheck, IconCopy } from "@tabler/icons-react"

import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

export function CopyAddCommand({ slug, name }: CopyAddCommandProps) {
  const { hasCopied, copy } = useCopyToClipboard()

  const handleCopy = () => copy(`npx shadcn@latest add @gammaui/${slug}`)

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={hasCopied ? "Copied" : `Copy install command for ${name}`}
      className="text-muted-foreground hover:text-foreground hover:bg-foreground/[0.05] focus-visible:ring-ring inline-flex max-w-full shrink-0 items-center gap-2 rounded-full border border-transparent py-1.5 pr-2.5 pl-3 font-mono text-xs shadow-[0_0_0_1px_var(--border)] transition-colors duration-150 outline-none focus-visible:ring-2"
    >
      <span className="truncate">@gammaui/{slug}</span>
      {hasCopied ? (
        <IconCheck
          className="text-primary size-3.5 shrink-0"
          stroke={2}
          aria-hidden
        />
      ) : (
        <IconCopy className="size-3.5 shrink-0" stroke={1.75} aria-hidden />
      )}
      <span className="sr-only" aria-live="polite">
        {hasCopied ? "Install command copied" : ""}
      </span>
    </button>
  )
}

interface CopyAddCommandProps {
  slug: string
  name: string
}
