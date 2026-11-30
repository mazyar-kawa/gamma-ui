import Link from "next/link"
import { IconBrandGithub } from "@tabler/icons-react"

import { siteConfig } from "@/config/sits"
import { Button } from "@/components/ui/button"

import { CtaCrystalBall } from "./cta-crystal-ball"
import { InstallCommandField } from "./install-command-field"

export function CtaSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="bg-card relative isolate grid grid-cols-[minmax(0,1fr)] items-center gap-6 overflow-hidden rounded-[28px] px-6 pt-14 pb-6 shadow-[0_0_0_1px_var(--border)] sm:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-10 lg:py-16 lg:pr-10 lg:pl-16">
        <div>
          <h2 className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.08]">
            Start with one component
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            Run one command in any shadcn project, then edit the file it adds.
            Every other component installs the same way.
          </p>

          <div className="mt-8">
            <InstallCommandField command={FIRST_COMMAND} />
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-11 w-full rounded-full px-6 sm:w-auto"
            >
              <Link href="/docs/components">Browse all components</Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="h-11 w-full rounded-full px-5 sm:w-auto"
            >
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandGithub className="size-4" stroke={1.75} aria-hidden />
                Star on GitHub
              </a>
            </Button>
          </div>
        </div>

        <div className="mx-auto aspect-square w-full max-w-[18rem] sm:max-w-[22rem] lg:max-w-none">
          <CtaCrystalBall />
        </div>
      </div>
    </section>
  )
}

const FIRST_COMMAND = "npx shadcn@latest add @gammaui/cloud-flow"
