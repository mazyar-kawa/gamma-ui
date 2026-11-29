import Link from "next/link"
import { IconChevronRight } from "@tabler/icons-react"

import { cn } from "@/lib/utils"
import { AnimatedList } from "@/registry/gammaui/animated-list"
import CloudFlow from "@/registry/gammaui/cloud-flow"
import CpuArchitecture from "@/registry/gammaui/cpu-architecture"
import ShadCnUI from "@/registry/gammaui/shadcn-ui"

import { CopyAddCommand } from "./copy-add-command"

function Components() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-16">
        <div className="max-w-2xl">
          <h2 className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.08]">
            See each component running before you add it
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            Every preview here is the real component. Copy its install command,
            or open the docs for props and variants.
          </p>
        </div>
        <Link
          href="/docs/components"
          className="text-foreground hover:bg-foreground/[0.05] focus-visible:ring-ring inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-transparent py-2 pr-3 pl-4 text-sm font-medium whitespace-nowrap shadow-[0_0_0_1px_var(--border)] transition-colors duration-150 outline-none focus-visible:ring-2 sm:self-auto"
        >
          Browse all components
          <IconChevronRight className="size-4" stroke={1.75} aria-hidden />
        </Link>
      </div>

      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {FEATURED_COMPONENTS.map((component) => (
          <li key={component.slug} className={component.span}>
            <ComponentTile component={component} />
          </li>
        ))}
      </ul>
    </section>
  )
}

function ComponentTile({ component }: { component: FeaturedComponent }) {
  return (
    <article className="bg-card @container flex h-full flex-col rounded-[20px] border border-transparent p-2 shadow-[0_0_0_1px_var(--border),0_1px_2px_rgba(0,0,0,0.04)]">
      <div
        className={cn(
          "bg-background relative flex flex-1 items-center justify-center overflow-hidden rounded-xl shadow-[inset_0_0_0_1px_var(--border)]",
          component.stageClassName
        )}
      >
        {component.preview}
      </div>

      <div className="flex flex-col items-start gap-3 px-2 pt-4 pb-2 @lg:flex-row @lg:items-end @lg:justify-between">
        <div className="min-w-0">
          <h3 className="text-foreground font-semibold">
            <Link
              href={`/docs/components/${component.slug}`}
              className="focus-visible:ring-ring rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-2"
            >
              {component.name}
            </Link>
          </h3>
          <p className="text-muted-foreground mt-1 text-sm text-pretty">
            {component.description}
          </p>
        </div>
        <CopyAddCommand slug={component.slug} name={component.name} />
      </div>
    </article>
  )
}

const NOTIFICATIONS = [
  { name: "Location", message: "Thomas has arrived home", time: "2h ago" },
  { name: "Fitness", message: "Daily step goal reached!", time: "1h ago" },
  { name: "Calendar", message: "Team meeting in 30 minutes", time: "45m ago" },
  { name: "Tasks", message: "3 tasks due today", time: "1d ago" },
  { name: "Health", message: "Heart rate elevated", time: "3h ago" },
  { name: "Email", message: "New message from manager", time: "5m ago" },
]

const FEATURED_COMPONENTS: FeaturedComponent[] = [
  {
    slug: "cloud-flow",
    name: "Cloud Flow",
    description: "Animated data paths for architecture and API diagrams.",
    span: "md:col-span-2 lg:col-span-7",
    stageClassName: "min-h-[260px] p-4 sm:p-6 lg:min-h-[340px]",
    preview: <CloudFlow />,
  },
  {
    slug: "cpu-architecture",
    name: "CPU Architecture",
    description: "A chip diagram with glowing traces and your own label.",
    span: "lg:col-span-5",
    stageClassName: "min-h-[260px] p-4 sm:p-6",
    preview: <CpuArchitecture />,
  },
  {
    slug: "shadcn-ui",
    name: "shadcn UI mark",
    description: "Glowing paths and shimmering text around a logo.",
    span: "lg:col-span-5",
    stageClassName: "min-h-[260px] p-4 sm:p-6",
    preview: <ShadCnUI className="w-full" />,
  },
  {
    slug: "animated-list",
    name: "Animated List",
    description: "Notifications that stack into a column and keep scrolling.",
    span: "md:col-span-2 lg:col-span-7",
    stageClassName: "min-h-[360px] sm:min-h-[400px]",
    preview: (
      <div className="absolute inset-0">
        <AnimatedList
          stackGap={20}
          columnGap={70}
          scaleFactor={0.05}
          scrollDownDuration={5}
          formationDuration={1}
        >
          {NOTIFICATIONS.map((notification) => (
            <div
              key={notification.name}
              className="bg-card flex w-full max-w-[340px] items-center gap-4 rounded-2xl border border-transparent p-4 shadow-[0_0_0_1px_var(--border),0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <div className="bg-primary text-primary-foreground flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-medium">
                {notification.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-foreground truncate text-sm font-medium">
                    {notification.name}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-xs">
                    {notification.time}
                  </span>
                </div>
                <p className="text-muted-foreground truncate text-sm">
                  {notification.message}
                </p>
              </div>
            </div>
          ))}
        </AnimatedList>
      </div>
    ),
  },
]

interface FeaturedComponent {
  slug: string
  name: string
  description: string
  span: string
  stageClassName: string
  preview: React.ReactNode
}

export default Components
