# App Download CTA

An animated app-download section with dual neutral device mockups.

[Live Spy UI demo](https://spyui.online/blocks/app-download-cta)

![Rendered showcase with original media](preview-loaded.png)

## Install

Prerequisites: React 19, Next.js App Router (or compatible client React setup), Tailwind CSS 4, shadcn/ui configuration with standard semantic color tokens.

From your existing shadcn project, install directly from this public GitHub repository:

```bash
npx shadcn@latest add spyui-library/app-download-cta/app-download-cta
```

Alternatively, use the published registry item URL:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/spyui-library/app-download-cta/main/r/app-download-cta.json
```

Or copy [the standalone source](components/app-download-cta.tsx) into your configured components directory and install:

```bash
npm install framer-motion@15.0.4 lucide-react@1.97.0
```

## Usage

```tsx
import AppDownloadCta from "@/components/app-download-cta";

export default function Example() {
  return <AppDownloadCta primaryImage="/demo/app-download-cta/app-light.svg" secondaryImage="/demo/app-download-cta/app-dark.svg" />;
}
```

The illustrated previews use original demo-only media. Copy the included `public/demo/` folder into your project, or supply your own authorized image URLs and production links.

## Props and behavior

primaryUrl, secondaryUrl (optional action URLs), primaryImage, secondaryImage (optional image URLs). Set destination URLs and supply your own product screenshots before publishing.

## License and attribution

MIT applies to the original source code and permitted modifications only; see LICENSE and NOTICE. Source from Spy UI owner-authorized exact free component at f1621224; neutral release adaptations only. No independent third-party authorship claim is made. Example content and neutral placeholder geometry are supplied to demonstrate the code; no third-party trademark, brand asset or media rights are granted. This is a standalone showcase, not a license for the broader Spy UI catalog.
