"use client"

import { useState } from "react"
import Link from "next/link"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { IconCheck, IconChevronRight, IconCopy } from "@tabler/icons-react"

import {
  GAMMA_UI_INSTALL_STEPS,
  PACKAGE_MANAGERS,
  type InstallStep,
  type PackageManager,
} from "@/config/workflow"
import { cn } from "@/lib/utils"
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

export function InstallSteps() {
  const [activeStepId, setActiveStepId] = useState(GAMMA_UI_INSTALL_STEPS[0].id)
  const [packageManager, setPackageManager] = useState<PackageManager>("npm")

  const activeIndex = GAMMA_UI_INSTALL_STEPS.findIndex(
    (step) => step.id === activeStepId
  )
  const activeStep = GAMMA_UI_INSTALL_STEPS[activeIndex]
  const nextStep = GAMMA_UI_INSTALL_STEPS[activeIndex + 1]

  return (
    <TabsPrimitive.Root
      value={activeStepId}
      onValueChange={setActiveStepId}
      orientation="vertical"
      className="grid gap-8 md:grid-cols-12 md:gap-8 lg:gap-12"
    >
      <TabsPrimitive.List
        aria-label="Installation steps"
        className="flex flex-col gap-1 md:col-span-5"
      >
        {GAMMA_UI_INSTALL_STEPS.map((step, index) => (
          <TabsPrimitive.Trigger
            key={step.id}
            value={step.id}
            className="group hover:bg-foreground/[0.03] data-[state=active]:bg-foreground/[0.05] focus-visible:ring-ring flex gap-4 rounded-2xl px-4 py-4 text-left transition-colors duration-150 outline-none focus-visible:ring-2"
          >
            <span className="border-border text-muted-foreground group-data-[state=active]:border-primary group-data-[state=active]:bg-primary group-data-[state=active]:text-primary-foreground mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors duration-150">
              {index + 1}
            </span>
            <span className="min-w-0">
              <span className="text-muted-foreground group-data-[state=active]:text-foreground block text-[15px] font-semibold transition-colors duration-150">
                {step.title}
              </span>
              <span className="text-muted-foreground mt-1 hidden text-sm leading-relaxed text-pretty group-data-[state=active]:block md:block">
                {step.description}
              </span>
            </span>
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>

      <div className="relative md:sticky md:top-24 md:col-span-7 md:self-start">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-4 top-1/3 -bottom-14 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(26,56,230,0.42),transparent_68%)] opacity-70 blur-2xl sm:-inset-x-10 dark:opacity-100"
        />

        <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-[#0a0c12] text-[#e6ecff] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_30px_60px_-30px_rgba(26,56,230,0.55)]">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-2.5">
            <span className="truncate font-mono text-xs text-white/50">
              {activeStep.snippet ? activeStep.snippet.filename : "Terminal"}
            </span>
            <div className="flex items-center gap-2">
              {activeStep.command && (
                <PackageManagerSwitch
                  value={packageManager}
                  onChange={setPackageManager}
                />
              )}
              <CopyButton
                text={getStepText(activeStep, packageManager)}
                label={activeStep.snippet ? "Copy code" : "Copy command"}
              />
            </div>
          </div>

          {GAMMA_UI_INSTALL_STEPS.map((step) => (
            <TabsPrimitive.Content
              key={step.id}
              value={step.id}
              className="focus-visible:ring-primary/60 outline-none focus-visible:ring-2 focus-visible:ring-inset"
            >
              <pre className="motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1 min-h-[15rem] overflow-x-auto px-5 py-6 font-mono text-[13px] leading-[1.7] duration-200 ease-out">
                {step.command ? (
                  <code>
                    <span className="text-[#9ebdff] select-none">$ </span>
                    {step.command[packageManager]}
                    {step.output && (
                      <span className="mt-4 block text-white/45 select-none">
                        {step.output.map((line, index) => (
                          <span
                            key={line}
                            className="motion-safe:animate-in motion-safe:fade-in-0 block duration-300 ease-out"
                            style={{
                              animationDelay: `${120 + index * 90}ms`,
                              animationFillMode: "both",
                            }}
                          >
                            {line}
                          </span>
                        ))}
                      </span>
                    )}
                  </code>
                ) : (
                  <code>{step.snippet?.code}</code>
                )}
              </pre>
            </TabsPrimitive.Content>
          ))}

          <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-4 py-3 text-sm">
            <span className="text-white/45 tabular-nums">
              Step {activeIndex + 1} of {GAMMA_UI_INSTALL_STEPS.length}
            </span>
            {nextStep ? (
              <button
                type="button"
                onClick={() => setActiveStepId(nextStep.id)}
                className="focus-visible:ring-primary/60 inline-flex items-center gap-1 rounded-full py-1 pr-2 pl-3 font-medium text-white/85 transition-colors duration-150 outline-none hover:bg-white/[0.08] hover:text-white focus-visible:ring-2"
              >
                Next: {nextStep.title}
                <IconChevronRight
                  className="size-4"
                  stroke={1.75}
                  aria-hidden
                />
              </button>
            ) : (
              <Link
                href="/docs/components"
                className="focus-visible:ring-primary/60 inline-flex items-center gap-1 rounded-full py-1 pr-2 pl-3 font-medium text-white/85 transition-colors duration-150 outline-none hover:bg-white/[0.08] hover:text-white focus-visible:ring-2"
              >
                Browse all components
                <IconChevronRight
                  className="size-4"
                  stroke={1.75}
                  aria-hidden
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    </TabsPrimitive.Root>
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
      className="flex rounded-full bg-white/[0.06] p-0.5"
    >
      {PACKAGE_MANAGERS.map((manager) => (
        <button
          key={manager}
          type="button"
          role="radio"
          aria-checked={value === manager}
          onClick={() => onChange(manager)}
          className={cn(
            "focus-visible:ring-primary/60 rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors duration-150 outline-none focus-visible:ring-2",
            value === manager
              ? "bg-white/[0.14] text-white"
              : "text-white/50 hover:text-white/80"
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

  const handleCopy = () => copy(text)

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={hasCopied ? "Copied" : label}
      className="focus-visible:ring-primary/60 flex size-8 items-center justify-center rounded-full text-white/60 transition-colors duration-150 outline-none hover:bg-white/[0.08] hover:text-white focus-visible:ring-2"
    >
      {hasCopied ? (
        <IconCheck className="size-4 text-[#9ebdff]" stroke={2} aria-hidden />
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
