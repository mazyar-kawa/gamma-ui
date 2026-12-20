"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { IconCheck, IconCopy, IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react"

import {
  GAMMA_UI_INSTALL_STEPS,
  PACKAGE_MANAGERS,
  type InstallStep,
  type PackageManager,
} from "@/config/workflow"
import { cn } from "@/lib/utils"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

const HOLD_MS = 4800
const spring = { type: "spring", stiffness: 140, damping: 20, mass: 0.9 } as const
const easeOut = [0.22, 1, 0.36, 1] as const

const stepLabels = ["Create", "Init", "Add", "Use", "Run"]

const stepColors = [
  { light: "#ffe08a", deep: "#f59e0b" },
  { light: "#ddd6fe", deep: "#7c3aed" },
  { light: "#a7f3d0", deep: "#059669" },
  { light: "#bae6fd", deep: "#2563eb" },
  { light: "#fecdd3", deep: "#e11d48" },
]

function StepGlyph({ index, active }: { index: number; active: boolean }) {
  const id = `install-step-glyph-${index}`
  const color = stepColors[index]
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn(
        "size-7 shrink-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.28)]",
        active && "scale-105"
      )}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color.light} />
          <stop offset="1" stopColor={color.deep} />
        </linearGradient>
      </defs>
      {index === 0 && (
        <>
          <path d="M3.5 9.2 7.2 5.8h4.2l1.6 1.8h7.5v10.6H3.5Z" fill={`url(#${id})`} />
          <path d="M3.5 10.6h17" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
        </>
      )}
      {index === 1 && (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill={`url(#${id})`} />
          <path d="M8 9.2h5.2M12.2 8v2.4M8 14.8h8M14.6 13.6v2.4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="13.2" cy="9.2" r="1.15" fill="#fff" />
          <circle cx="9.4" cy="14.8" r="1.15" fill="#fff" />
        </>
      )}
      {index === 2 && (
        <>
          <path d="M12 3.6 20 8v8l-8 4.4L4 16V8Z" fill={`url(#${id})`} />
          <path d="M12 12.2 20 8M12 12.2 4 8M12 12.2v8.2" stroke="#fff" strokeOpacity="0.75" strokeWidth="1.2" fill="none" />
        </>
      )}
      {index === 3 && (
        <>
          <path d="M10 5.2 4.2 12 10 18.8l1.7-1.5L7.6 12l4.1-5.3Z" fill={`url(#${id})`} />
          <path d="M14 5.2 19.8 12 14 18.8l-1.7-1.5L16.4 12 12.3 6.7Z" fill={`url(#${id})`} />
        </>
      )}
      {index === 4 && (
        <>
          <circle cx="12" cy="12" r="8.2" fill={`url(#${id})`} />
          <path d="M10 8.4v7.2l6-3.6Z" fill="#fff" />
        </>
      )}
    </svg>
  )
}

export function InstallSteps() {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [reading, setReading] = useState(false)
  const [packageManager, setPackageManager] = useState<PackageManager>("npm")

  const playing = !stopped && !reading && !reduceMotion
  const step = GAMMA_UI_INSTALL_STEPS[index]

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % GAMMA_UI_INSTALL_STEPS.length)
    }, HOLD_MS)
    return () => window.clearTimeout(timer)
  }, [playing, index])

  const selectStep = (next: number) => setIndex(next)

  return (
    <div className="flex flex-col items-center">
      <div className="mb-8 flex flex-wrap items-center justify-center gap-y-2">
        <nav aria-label="Installation steps" className="flex flex-wrap items-center justify-center">
          {GAMMA_UI_INSTALL_STEPS.map((item, itemIndex) => (
            <div key={item.id} className="flex items-center">
              {itemIndex > 0 && (
                <span className="bg-border relative mx-1 h-0.5 w-3.5 overflow-hidden rounded-full sm:mx-2 sm:w-7">
                  <motion.i
                    className="bg-foreground absolute inset-0 origin-left"
                    initial={false}
                    animate={{ scaleX: index >= itemIndex ? 1 : 0 }}
                    transition={{ duration: 0.45, ease: easeOut }}
                  />
                </span>
              )}
              <button
                type="button"
                onClick={() => selectStep(itemIndex)}
                aria-current={index === itemIndex ? "step" : undefined}
                className={cn(
                  "focus-visible:ring-ring relative flex items-center gap-2 px-3 py-2 text-sm font-semibold tracking-tight outline-none focus-visible:ring-2 sm:px-4 sm:text-[15px]",
                  index === itemIndex ? "text-foreground" : "text-foreground/45"
                )}
              >
                {index === itemIndex && (
                  <motion.span
                    layoutId="install-step-pill"
                    className="border-foreground bg-background absolute inset-0 overflow-hidden rounded-full border-2 shadow-[0_3px_0_0_var(--foreground),0_12px_24px_color-mix(in_oklab,var(--primary)_22%,transparent)]"
                    transition={spring}
                  >
                    <span
                      key={`${index}-${playing ? "play" : "hold"}`}
                      className="install-step-progress bg-primary absolute inset-x-0 bottom-0 h-[3px] origin-left"
                      style={{
                        animationName: "install-step-fill",
                        animationDuration: `${HOLD_MS}ms`,
                        animationTimingFunction: "linear",
                        animationFillMode: "forwards",
                        animationPlayState: playing ? "running" : "paused",
                      }}
                    />
                  </motion.span>
                )}
                <span className="relative z-10">
                  <StepGlyph index={itemIndex} active={index === itemIndex} />
                </span>
                <span className="relative z-10">{stepLabels[itemIndex]}</span>
              </button>
            </div>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setStopped((current) => !current)}
          disabled={Boolean(reduceMotion)}
          aria-pressed={stopped || Boolean(reduceMotion)}
          className="text-foreground/50 hover:text-foreground focus-visible:ring-ring ml-2 inline-flex size-9 items-center justify-center rounded-full outline-none focus-visible:ring-2"
        >
          {stopped || reduceMotion ? (
            <IconPlayerPlay className="size-4" stroke={1.75} aria-hidden />
          ) : (
            <IconPlayerPause className="size-4" stroke={1.75} aria-hidden />
          )}
          <span className="sr-only">
            {stopped || reduceMotion ? "Play steps" : "Pause steps"}
          </span>
        </button>
      </div>

      <div className="relative w-full max-w-3xl">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-4 top-1/3 -bottom-14 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(26,56,230,0.42),transparent_68%)] opacity-70 blur-2xl sm:-inset-x-10 dark:opacity-100"
        />
        <div
          className="bg-card text-card-foreground relative overflow-hidden rounded-[20px] border border-border shadow-[0_24px_50px_-28px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
          onMouseEnter={() => setReading(true)}
          onMouseLeave={() => setReading(false)}
          onFocusCapture={() => setReading(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setReading(false)
          }}
        >
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
            <span className="text-foreground/50 truncate font-mono text-xs">
              {step.snippet ? step.snippet.filename : "Terminal"}
            </span>
            <div className="flex items-center gap-2">
              {step.command && (
                <PackageManagerSwitch
                  value={packageManager}
                  onChange={setPackageManager}
                />
              )}
              <CopyButton
                text={getStepText(step, packageManager)}
                label={step.snippet ? "Copy code" : "Copy command"}
              />
            </div>
          </div>

          <div className="min-h-[16.5rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.pre
                key={step.id}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="overflow-x-auto px-5 py-6 font-mono text-[13px] leading-[1.7]"
              >
                {step.command ? (
                  <code>
                    <span className="text-primary select-none">$ </span>
                    {step.command[packageManager]}
                    {step.output && (
                      <span className="text-foreground/50 mt-4 block select-none">
                        {step.output.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </span>
                    )}
                  </code>
                ) : (
                  <code>{step.snippet?.code}</code>
                )}
              </motion.pre>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm">
            <span className="text-foreground/50 tabular-nums">
              Step {index + 1} of {GAMMA_UI_INSTALL_STEPS.length}
            </span>
            {index === GAMMA_UI_INSTALL_STEPS.length - 1 ? (
              <Link
                href="/docs/components"
                className="text-foreground focus-visible:ring-primary/60 rounded-full py-1 pr-2 pl-3 font-medium outline-none hover:bg-muted focus-visible:ring-2"
              >
                Browse all components
              </Link>
            ) : (
              <span className="text-foreground/50">
                Next: {GAMMA_UI_INSTALL_STEPS[index + 1].title}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 min-h-12 max-w-xl px-4 text-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={step.id}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="text-muted-foreground text-sm leading-relaxed sm:text-base"
          >
            <span className="text-foreground font-semibold">{step.title}.</span>{" "}
            {step.description}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}

function PackageManagerSwitch({
  value,
  onChange,
}: {
  value: PackageManager
  onChange: (value: PackageManager) => void
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Package manager"
      className="bg-muted flex rounded-full p-0.5"
    >
      {PACKAGE_MANAGERS.map((manager) => (
        <button
          key={manager}
          type="button"
          role="radio"
          aria-checked={value === manager}
          onClick={() => onChange(manager)}
          className={cn(
            "focus-visible:ring-primary/60 rounded-full px-2.5 py-1 font-mono text-[11px] outline-none focus-visible:ring-2",
            value === manager
              ? "bg-background text-foreground"
              : "text-foreground/50 hover:text-foreground"
          )}
        >
          {manager}
        </button>
      ))}
    </div>
  )
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const { hasCopied, copy } = useCopyToClipboard()

  return (
    <button
      type="button"
      onClick={() => copy(text)}
      aria-label={hasCopied ? "Copied" : label}
      className="text-foreground/50 hover:bg-muted hover:text-foreground focus-visible:ring-primary/60 flex size-8 items-center justify-center rounded-full outline-none focus-visible:ring-2"
    >
      {hasCopied ? (
        <IconCheck className="text-primary size-4" stroke={2} aria-hidden />
      ) : (
        <IconCopy className="size-4" stroke={1.75} aria-hidden />
      )}
      <span className="sr-only" aria-live="polite">
        {hasCopied ? "Copied to clipboard" : ""}
      </span>
    </button>
  )
}

function getStepText(step: InstallStep, packageManager: PackageManager) {
  if (step.command) return step.command[packageManager]
  return step.snippet?.code ?? ""
}
