# DevKit

**Everything you need. Right in your browser.**

DevKit is a privacy-focused developer workspace that brings
12 essential developer utilities together in one fast,
accessible and responsive application.

Tool inputs are processed locally in the browser without
requiring a backend, database or user account.

## Features

- 12 integrated developer utilities
- Local browser-based processing
- Light, dark and system themes
- Keyboard-accessible command palette
- Favorite tools and recently opened history
- Responsive workspace and collapsible sidebar
- On-demand Monaco Editor
- Isolated Web Worker execution
- Automated unit and browser testing
- Static deployment architecture
- Accessible toast notifications with Sonner
- Persistent inline validation errors

## Developer Tools

| Tool                | Description                                      |
| ------------------- | ------------------------------------------------ |
| JSON Formatter      | Format, validate and minify JSON                 |
| JSON to TypeScript  | Generate TypeScript types from JSON              |
| Text Diff Checker   | Compare text and highlight changes               |
| JWT Decoder         | Inspect JWT headers and payloads                 |
| Base64 Converter    | Encode and decode Base64 and Base64URL           |
| URL Encoder         | Encode and decode URLs and form values           |
| UUID Generator      | Generate UUID v4 identifiers                     |
| Hash Generator      | Generate SHA-256, SHA-384 and SHA-512 hashes     |
| Regex Playground    | Test expressions and inspect capture groups      |
| Timestamp Converter | Convert Unix timestamps and dates                |
| Color Converter     | Convert HEX, RGB and HSL colors                  |
| CSS Playground      | Experiment with CSS and generate reusable styles |

## Technology Stack

| Technology     | Purpose                                     |
| -------------- | ------------------------------------------- |
| Next.js        | Application framework and static generation |
| React          | Interactive user interfaces                 |
| TypeScript     | Type safety                                 |
| Tailwind CSS   | Styling and responsive design               |
| shadcn/ui      | Accessible UI components                    |
| Zustand        | Workspace preference management             |
| Monaco Editor  | Advanced code editing                       |
| Web Crypto API | Cryptographic hashing and UUID generation   |
| Web Workers    | Isolated computation                        |
| Vitest         | Unit and regression testing                 |
| Playwright     | End-to-end browser testing                  |
| axe-core       | Automated accessibility testing             |
| ESLint         | Code quality                                |
| Prettier       | Code formatting                             |
| Sonner         | Global toast notifications                  |

## Architecture

DevKit follows a feature-based architecture, separating
application routes, reusable UI components, utility logic
and workspace state.

```text
devkit/
├── public/
│   └── workers/
├── scripts/
├── src/
│   ├── app/
│   │   └── tools/
│   ├── components/
│   │   ├── editor/
│   │   ├── layout/
│   │   ├── shared/
│   │   └── ui/
│   ├── config/
│   ├── features/
│   ├── lib/
│   └── stores/
├── tests/
│   ├── unit/
│   └── e2e/
├── next.config.ts
├── playwright.config.ts
├── vitest.config.ts
└── package.json
```

Each developer tool contains its own interface and
utility functions, allowing individual features to be
maintained and tested independently.

A centralized tool registry manages available tools,
navigation, descriptions and workspace integration.

## Getting Started

### Prerequisites

- Node.js 22.12 or later within the Node.js 22 series
- npm
- Python 3 for local static serving and browser tests

### Installation

Clone this repository and navigate into the project directory.

```bash
npm ci
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

No database, external API keys or authentication
configuration is required.

## Environment Variables

| Variable | Description                                  | Required        |
| -------- | -------------------------------------------- | --------------- |
| SITE_URL | Production website URL used for SEO metadata | Production only |

Development builds can run without environment variables.

Configure SITE_URL before deploying to enable production
canonical URLs, sitemap generation and search indexing.

## Available Commands

| Command                 | Description                                          |
| ----------------------- | ---------------------------------------------------- |
| npm run dev             | Start the development server                         |
| npm run build           | Generate the production static export                |
| npm run lint            | Run ESLint                                           |
| npm run format          | Format source files                                  |
| npm run format:check    | Check formatting                                     |
| npm run test            | Run unit tests                                       |
| npm run test:watch      | Run tests in watch mode                              |
| npm run test:e2e        | Run browser tests                                    |
| npm run test:e2e:ui     | Open Playwright's testing interface                  |
| npm run test:e2e:report | View the browser test report                         |
| npm run check           | Run standard project verification                    |
| npm run check:full      | Run complete project verification                    |
| npm run monaco:workers  | Generate local Monaco workers                        |
| npm run security:monaco | Apply and verify the temporary Monaco security patch |

## Testing

DevKit includes automated tests covering utility functions,
input validation, browser interactions, navigation,
workspace persistence and selected privacy and accessibility
requirements.

Install the browser testing dependencies:

```bash
npx playwright install --with-deps chromium
```

Run the complete verification workflow:

```bash
npm run check:full
```

## Privacy and Security

DevKit is designed to process tool inputs locally.

- Tool inputs are not intentionally uploaded to a server.
- Sensitive input is not automatically persisted.
- Workspace preferences are stored locally.
- Cryptographic operations use the native Web Crypto API.
- Regular expressions execute inside isolated Web Workers.
- Expensive regex evaluations have a timeout.
- User-provided text is rendered without HTML injection.
- Monaco Editor and its workers are hosted locally.

The project also includes a temporary, version-pinned
Monaco security patch to address its bundled DOMPurify
dependency. This workaround should be removed when an
appropriate upstream fix becomes available.

JWT decoding does not verify token authenticity.
Base64 encoding is not encryption, and ordinary
cryptographic hashes are not password-storage algorithms.

## Performance

DevKit is designed to minimize unnecessary processing
and initial resource downloads through:

- Static page generation
- Route-based code splitting
- On-demand Monaco Editor initialization
- Lightweight read-only code viewers
- Controlled route prefetching
- Local Web Workers
- Minimal runtime dependencies

### Local Lighthouse Results

Representative local production-build measurements:

| Page             | Performance | Accessibility | Best Practices |
| ---------------- | ----------: | ------------: | -------------: |
| Dashboard        |          97 |           100 |            100 |
| JSON Formatter   |          86 |           100 |            100 |
| Regex Playground |          78 |           100 |            100 |
| Color Converter  |          89 |           100 |            100 |

These are laboratory measurements, not production field
data or guarantees of accessibility compliance.
Results may vary depending on hardware, network
conditions and browser activity.

## Production Build

```bash
npm run build
```

The production website is generated inside the `out`
directory.

To preview the static build locally:

```bash
python3 -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open `http://127.0.0.1:4173` in your browser.SITE_URL

**Live Demo:** [DevKit](https://devkit.wardude.workers.dev)

## Deployment

DevKit uses static website generation and does not
require a dedicated application server or database.

The generated output can be deployed to compatible
static hosting platforms.

Production hosting should provide HTTPS, appropriate
security headers and asset caching.

## Author

Built by **WarDude**.

DevKit demonstrates practical frontend architecture,
developer experience, browser-based computation,
performance optimization, security-conscious engineering
and automated testing.

---

**DevKit — Built for developers. Designed for everyday use.**
