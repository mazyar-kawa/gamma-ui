import Link from "next/link"
import { IconBrandGithub } from "@tabler/icons-react"

import { siteConfig } from "@/config/sits"
import { Button } from "@/components/ui/button"

import { CtaCrystalBall } from "./cta-crystal-ball"
import { InstallCommandField } from "./install-command-field"

export function CtaSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pb-32">
      <div className="bg-card relative isolate grid grid-cols-[minmax(0,1fr)] items-center gap-6 overflow-hidden rounded-[28px] border border-transparent px-6 pt-14 pb-6 shadow-[0_0_0_1px_var(--border)] sm:px-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-10 lg:py-16 lg:pr-10 lg:pl-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] dark:shadow-[0_0_0_1px_var(--border),inset_0_1px_0_rgba(255,255,255,0.05)]">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_100%,black,transparent_75%)] bg-[size:56px_56px] bg-[position:-1px_-1px] lg:[mask-image:radial-gradient(ellipse_45%_90%_at_80%_60%,black,transparent_75%)]"
        />
        <div
          aria-hidden
          className="absolute bottom-[-30%] left-1/2 -z-10 aspect-square w-[min(44rem,130%)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(26,56,230,0.22),transparent)] lg:top-1/2 lg:bottom-auto lg:left-[80%] lg:-translate-y-1/2 dark:bg-[radial-gradient(closest-side,rgba(26,56,230,0.45),transparent)]"
        />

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
