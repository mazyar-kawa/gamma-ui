import Link from "next/link"

import { Button } from "@/components/ui/button"

import { InstallSteps } from "./install-steps"

function Features() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.08]">
            Five steps from an empty folder to a working component
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            Gamma UI installs through the shadcn CLI you already use. There is
            nothing extra to configure, and every file lands in your repo.
          </p>
        </div>
        <Button
          asChild
          variant="outline"
          className="self-start rounded-full lg:self-auto"
        >
          <Link href="/docs/quick-start">Read the quick start</Link>
        </Button>
      </div>

      <InstallSteps />
    </section>
  )
}

export default Features
