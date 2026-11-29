import { IconPlus } from "@tabler/icons-react"

import { SHOWCASE_PROJECTS } from "@/config/showcase"
import { getGitHubIssueUrl } from "@/lib/github"

import { ShowcaseCard } from "./showcase-card"

function Showcase() {
  const [featured, ...rest] = SHOWCASE_PROJECTS

  return (
    <section className="border-border/60 border-t">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-16">
          <div className="max-w-xl">
            <h2 className="text-foreground text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl md:leading-[1.08]">
              Sites built with Gamma UI
            </h2>
            <p className="text-muted-foreground mt-4 text-base leading-relaxed text-pretty sm:text-lg">
              Studios, portfolios and products running these components in
              production.
            </p>
          </div>
          <a
            href={ADD_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:bg-foreground/[0.05] focus-visible:ring-ring inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-transparent py-2 pr-4 pl-3 text-sm font-medium whitespace-nowrap shadow-[0_0_0_1px_var(--border)] transition-colors duration-150 outline-none focus-visible:ring-2 sm:self-auto"
          >
            <IconPlus className="size-4" stroke={1.75} aria-hidden />
            Add your site
          </a>
        </div>

        {featured && (
          <ul className="grid gap-5 md:grid-cols-2">
            <li className="md:col-span-2">
              <ShowcaseCard project={featured} isFeatured className="h-full" />
            </li>
            {rest.map((project) => (
              <li key={project.id}>
                <ShowcaseCard project={project} className="h-full" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

const ADD_SITE_URL = getGitHubIssueUrl({
  owner: "mazyar-kawa",
  repo: "gamma-ui",
  title: "Showcase: <your site name>",
  body: "Site URL:\n\nWhat kind of site is it (studio, personal, product, …)?\n\nWhich Gamma UI components does it use?\n",
})

export default Showcase
