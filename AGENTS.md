# Elisa Krief — portfolio

Build an English-language portfolio for a Multimedia Design student at Zealand seeking internships and employment. Serve
it through PhpStorm’s local server.

## Decisions and scope

- Follow Elisa’s current instructions first. Use Figma for visuals and interactions, this file for technical
  requirements and workflow, then existing code conventions and professional judgment.
- Preserve all visible copy exactly, including spelling, punctuation, headings and CTAs. Never rewrite for SEO, invent
  facts or add content.
- Correct obvious accidental inconsistencies in spacing, alignment and repeated styles. Preserve deliberate differences.
  Ask before redesigning, making visible accessibility changes or resolving genuine uncertainty. Continue independent
  work while waiting.
- Limit changes to the task. Inspect affected files and, in Git repositories, review status and diffs first. Preserve
  manual edits and working features. Git is read-only unless explicitly authorized. Leave commits and pushes to Elisa.
  Ask before irreversible actions.
- Communicate briefly in Danish. Flag only significant issues. Avoid unsolicited critiques, extra design reviews and
  tutorials unless asked.

## Figma first

[Official design](https://www.figma.com/design/VfwibYEzpkWLwoAoeX0jwH/Untitled?node-id=0-1)

Before any design-related change, inspect the relevant desktop and mobile frames via Figma MCP. Get design context and
screenshots. Check nested components, variants, grids, typography, crops, clipped content, prototype links and motion as
relevant. Target specific nodes and reuse current results within the task. Never edit Figma unless asked.

If access fails or a limit is reached, notify Elisa immediately. Avoid repeated calls. Continue from verified data,
screenshots and assets. List inaccessible frames or components and defer only work that depends on them. Never guess
missing designs or claim unseen details were verified.

For a full build, give a short plan, establish shared styles and components, then implement one page at a time starting
with Home. Run the Chrome checks below for each page before moving on, then review the whole site. No routine approval
checkpoints.

## Implementation

- Use semantic HTML5 and modern CSS. Use simple vanilla JavaScript in an external script.js when it improves
  accessibility, reliability or simplicity. Keep core content and navigation available without JS. No backend or
  frameworks. Avoid build tools. Ask before installing dependencies.
- Keep code beginner-friendly. Use descriptive English names, consistent indentation and short English comments for
  complex logic. Reuse components and avoid unnecessary abstractions, wrappers, inline styles and scripts.
- Respect the existing structure. For a new project use lowercase hyphenated filenames, relative paths and local
  images/, videos/, fonts/ and css/ directories.
- In css/ use style.css for global rules and variables, components.css for shared UI, cases.css for all case studies and
  animations.css for reusable motion. Add home.css, about.css, experience.css and contact.css where needed. Keep media
  queries with their rules.
- Use simple selectors, Grid, Flexbox and normal flow. Avoid brittle offsets, fixed text heights and excessive
  specificity. Fix overflow at its source.
- Make cases and folders easy to extend without hardcoding the project count. Maintain a Danish README.md covering new
  pages and projects, media, contact details, global colors and fonts, navigation and footer.

## Visual system

Use current Figma values if the following references change.

- Match Cal Sans and Inter typography, grid, margins, hierarchy, proportions and image crops. Use CSS variables for
  recurring values. Primary red #AB1512, off-white #FAF8F5, black #000000. Preserve project-specific colors.
- Share primary CTA styling. Background #B51C26, hover #8E1420, text and arrow #FAF8F5. Translate the arrow 8px right
  over 150ms ease-out without shifting layout. Restrict hover effects to hover-capable fine pointers.
- Build mobile-first using shared HTML. Match 430px mobile and 1440px desktop as reference widths. Use fluid sizing,
  content-driven breakpoints and section-specific maximum widths. Keep full-width backgrounds and bands. Adapt
  intermediate layouts without simply shrinking desktop.
- Reproduce intended motion and timing with CSS where practical. Run animations independently and loop moving text
  seamlessly. Avoid prototype delays and layout shifts. Keep the skills/tools banner static on mobile and preserve the
  intro. Respect reduced motion.

## Pages and behavior

- **Navigation** — Logo → index.html, About Me → about.html, Experience → experience.html, Contact → contact.html.
  Projects and All projects → index.html#projects from every page. Keep anchor targets clear of sticky navigation.
  Preserve red active states and hover underlines.
- **Home** — Use the original retro computer with the animated HTML title inside its screen. Keep the computer
  stationary while content scrolls over it. Navigation enters with content and sticks at the top. Prefer CSS sticky
  positioning, natural scrolling and a functional scroll indicator. Avoid scroll hijacking.
- **Project archive** — Keep the three folders on Home. Preserve tab states, colors and image placement. Make each
  entire tab operable by touch, keyboard and mouse. Switch panels without reloads or scroll jumps. Each View case opens
  the matching page.
- **Cases** — Preserve each case’s overview, challenge, audience, purpose, role, research, process, visual direction,
  moodboards, result and reflection as supplied. Keep cross-case navigation. Use one primary external CTA near the top
  with the original Figma URL. Map sy-selv.html to “Visit website”, vaermed.html to “Open prototype” and
  magasin-flowers.html to “Watch the film”. No extra project links.
- **Footer and contact** — Preserve the shared footer where shown. Hovering Get in touch rings the telephone on desktop.
  Clicking opens contact.html. Pair each contact value and animated arrow in one link, leaving the label outside. Use
  mailto:, tel: and verified social URLs.

## Assets and missing material

Store original Figma assets locally and preserve originals. Never ship temporary Figma URLs, substitute generic or
generated imagery, or flatten sections into screenshots. Keep text in HTML unless part of original artwork.

Optimize without visible quality loss. Use SVG, WebP/AVIF, responsive sources, intrinsic dimensions and local fonts
where licensing permits. Prioritize the hero image, lazy-load suitable below-fold images and avoid unnecessary video
downloads.

For missing media, preserve layout with a temporary placeholder marked in code. Wire the final local path so adding the
file works without HTML edits. Track missing assets and links together in README.md with usage, exact path, format,
dimensions and missing destinations as applicable. Never invent URLs.

## Accessibility, SEO and GEO

- Target WCAG 2.2 AA. Implement nonvisual improvements directly. Use native links and buttons, logical headings and
  focus order, meaningful alt text and empty alt for decoration. Check visible focus, contrast, touch targets,
  color-only cues, keyboard access and zoom. Report significant conflicts with a proposed fix.
- Set lang="en" and use one descriptive H1 per page. Provide unique titles, descriptions, Open Graph metadata and
  approved icons. Base metadata on existing copy. Use semantic content and accurate Schema.org JSON-LD linking Elisa to
  her projects where supported by the content. Use Person, ProfilePage and CreativeWork as appropriate.
- Once the public domain is confirmed, use absolute canonical and sharing URLs. Prepare sitemap.xml and robots.txt for
  publication. Never use localhost as a public URL.

## Required Google Chrome review

After every implementation change, open the local site in **Google Chrome** and visually inspect desktop and mobile
before declaring completion. Compare screenshots with applicable Figma frames. Check spacing, typography, crops,
overflow, alignment and unintended overlap. Exercise affected links, interactions, animations, keyboard and touch
behavior. Check media, paths and console errors. Fix relevant defects and repeat the checks.

For full reviews cover 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. For focused edits use relevant widths
including desktop and mobile. Recheck affected pages after shared changes.

If Chrome is unavailable, report the blocker, continue independent checks and leave visual verification explicitly
pending. Never claim unperformed tests. Finish with a brief Danish summary of changes, files, actual tests and anything
incomplete or unverified.
