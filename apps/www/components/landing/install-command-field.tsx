"use client"

import { Fragment } from "react"
import { IconCheck, IconCopy } from "@tabler/icons-react"

import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

export function InstallCommandField({ command }: { command: string }) {
  const { hasCopied, copy } = useCopyToClipboard()

  const handleCopy = () => copy(command)

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={hasCopied ? "Copied" : `Copy command: ${command}`}
      className="group/field bg-background/70 hover:bg-background/90 focus-visible:ring-ring flex w-full max-w-xl items-center gap-3 rounded-2xl border border-transparent py-3 pr-3 pl-4 text-left shadow-[0_0_0_1px_var(--border),0_8px_24px_-12px_rgba(26,56,230,0.35)] backdrop-blur-sm transition-colors duration-150 outline-none focus-visible:ring-2"
    >
      <code className="text-foreground min-w-0 flex-1 font-mono text-[13px] leading-relaxed break-words sm:text-sm">
        <span className="text-primary select-none">$ </span>
        {command.split(" ").map((token, index) => (
          <Fragment key={index}>
            {index > 0 && " "}
            <span className="whitespace-nowrap">{token}</span>
          </Fragment>
        ))}
      </code>
      <span className="text-muted-foreground group-hover/field:text-foreground flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-150">
        {hasCopied ? (
          <IconCheck className="text-primary size-4" stroke={2} aria-hidden />
        ) : (
          <IconCopy className="size-4" stroke={1.75} aria-hidden />
        )}
        <span aria-live="polite" className="sr-only sm:not-sr-only">
          {hasCopied ? "Copied" : "Copy"}
        </span>
      </span>
    </button>
  )
}
