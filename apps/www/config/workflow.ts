export type PackageManager = "npm" | "pnpm" | "yarn" | "bun"

export const PACKAGE_MANAGERS: PackageManager[] = ["npm", "pnpm", "yarn", "bun"]

export interface InstallStep {
  id: string
  title: string
  description: string
  /** Shell command per package manager. */
  command?: Record<PackageManager, string>
  /** What the command prints, abridged. */
  output?: string[]
  /** Source file shown instead of a command. */
  snippet?: { filename: string; code: string }
}

export const GAMMA_UI_INSTALL_STEPS: InstallStep[] = [
  {
    id: "create",
    title: "Create a Next.js app",
    description:
      "Skip this if you already have one with TypeScript and Tailwind.",
    command: {
      npm: "npx create-next-app@latest my-app",
      pnpm: "pnpm create next-app my-app",
      yarn: "yarn create next-app my-app",
      bun: "bun create next-app my-app",
    },
    output: [
      "Creating a new Next.js app in ./my-app",
      "✔ Installed dependencies",
      "Success! Created my-app",
    ],
  },
  {
    id: "init",
    title: "Set up shadcn/ui",
    description: "Accept the defaults: App Router, Tailwind and the @/ alias.",
    command: {
      npm: "npx shadcn@latest init",
      pnpm: "pnpm dlx shadcn@latest init",
      yarn: "yarn shadcn init",
      bun: "bunx shadcn@latest init",
    },
    output: [
      "✔ Preflight checks",
      "✔ Writing components.json",
      "✔ Updating app/globals.css",
      "Success! Project initialization completed.",
    ],
  },
  {
    id: "add",
    title: "Add a component",
    description:
      "The source is copied into your repo, so you can edit it freely.",
    command: {
      npm: "npx shadcn@latest add @gammaui/cloud-flow",
      pnpm: "pnpm dlx shadcn@latest add @gammaui/cloud-flow",
      yarn: "yarn shadcn add @gammaui/cloud-flow",
      bun: "bunx shadcn@latest add @gammaui/cloud-flow",
    },
    output: [
      "✔ Checking registry",
      "✔ Installing dependencies",
      "✔ Created 1 file:",
      "  - components/gammaui/cloud-flow.tsx",
    ],
  },
  {
    id: "use",
    title: "Use it on a page",
    description:
      "Import it like any other component and style it with Tailwind.",
    snippet: {
      filename: "app/page.tsx",
      code: `import CloudFlow from "@/components/gammaui/cloud-flow"

export default function Page() {
  return (
    <main className="grid min-h-screen place-items-center">
      <CloudFlow />
    </main>
  )
}`,
    },
  },
  {
    id: "run",
    title: "Run the dev server",
    description: "Open localhost:3000 and check the component renders.",
    command: {
      npm: "npm run dev",
      pnpm: "pnpm dev",
      yarn: "yarn dev",
      bun: "bun dev",
    },
    output: ["▲ Next.js", "- Local: http://localhost:3000", "✓ Ready"],
  },
]
