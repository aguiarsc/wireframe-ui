# Contributing

Thanks for your interest in contributing to wireframe-ui. I'm happy to have you here.

Please take a moment to review this document before submitting your first pull request. I also strongly recommend that you check for open issues and pull requests to see if someone else is working on something similar.

If you need any help, feel free to reach out to [@aguiarsc](https://github.com/aguiarsc).

## About this repository

This repository contains the wireframe-ui component library and documentation site.

- I use [pnpm](https://pnpm.io) for package management.
- I use [Next.js](https://nextjs.org) for the documentation site.
- I use [Tailwind CSS](https://tailwindcss.com) for styling.
- I use [Vitest](https://vitest.dev) and React Testing Library for tests.

## Structure

This repository is structured as follows:

```
wireframe-ui
├── app
│   ├── page.tsx          # Landing page
│   ├── components/       # Component catalog & previews
│   ├── blocks/           # Pre-built wireframe blocks showcase
│   ├── docs/             # Installation & quick-start documentation
│   ├── comparison/       # Comparison with shadcn/ui Skeleton
│   └── migration/        # Wireframe-to-production migration guide
├── components            # Site UI components
├── hooks                 # Shared React hooks (including use-mobile)
├── registry
│   └── new-york
│       ├── ui            # Wireframe UI components (45)
│       ├── blocks        # Pre-built wireframe blocks (9)
│       └── lib           # CSS utilities, types, and responsive helpers
├── public
│   ├── llms.txt          # AI-friendly documentation
│   └── r                 # Built shadcn registry JSON files
└── tests                 # Vitest + React Testing Library test suite
```

| Path                       | Description                                    |
| -------------------------- | ---------------------------------------------- |
| `app`                      | The Next.js application for the website.       |
| `components`               | The React components for the website.          |
| `hooks`                    | Shared hooks (`use-mobile`, `use-component-search`). |
| `registry/new-york/ui`     | The wireframe UI components.                   |
| `registry/new-york/blocks` | Pre-built wireframe block compositions.        |
| `registry/new-york/lib`    | CSS, types, and responsive helpers.            |
| `public/r`                 | Built registry JSON files for the shadcn CLI.  |

## Development

### Fork & Clone

```bash
git clone https://github.com/your-username/wireframe-ui.git
cd wireframe-ui
git checkout -b my-new-branch
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Components

You can find the source code for the components under `registry/new-york/ui` and blocks under `registry/new-york/blocks`.

When adding or modifying components, please ensure that:

1. You update the component in `registry/new-york/ui` (or block in `registry/new-york/blocks`).
2. You register/update it in `registry.json`.
3. You update the documentation preview in `app/components/page.tsx` (or `app/blocks/page.tsx`), `components/search-command.tsx`, and `public/llms.txt`.
4. You run `pnpm registry:build` to regenerate `public/r/*.json`.
5. You run `pnpm validate` to validate the registry and TypeScript types.

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/) (`type(scope): message`), enforced via Commitlint:

- `feat`: new features or components
- `fix`: bug fixes
- `refactor`: code changes that neither fix a bug nor add a feature
- `docs`: documentation-only changes
- `style`: formatting or styling changes
- `perf`: performance improvements
- `test`: adding or updating tests
- `chore`: tooling, CI, or dependency maintenance

Example: `feat(components): add new wireframe text component`

## Testing & Verification

Before opening a pull request, please ensure all checks pass:

```bash
pnpm lint
pnpm format:check
pnpm type-check
pnpm validate:registry
pnpm test
pnpm build
```
