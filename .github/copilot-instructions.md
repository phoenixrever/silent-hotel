# Japanese Onsen Hotel Website

## Project identity
- This repository builds an official presentation website for a Japanese onsen hotel or ryokan.
- The primary audience is Japanese customers; customer-facing copy must be natural Japanese.
- Development discussion defaults to Chinese unless the user requests another language.
- Inspect `package.json` before assuming framework versions, dependencies, or scripts.

## Scope
The website presents the property, hot springs, guest rooms, cuisine, facilities,
and access information. Reservations are completed on an external booking
platform.

Do not implement user accounts, payment, room inventory, availability
management, internal booking, or order administration unless explicitly requested.

## Non-negotiable factual accuracy
Never invent the property's name, address, phone number, room count, room size,
occupancy, facilities, spring quality, spring effects, cuisine, ingredients,
prices, hours, transport details, awards, reviews, or reservation URLs.

Use explicit placeholders or ask for missing information. Do not present
placeholder assets or text as verified property information.

## Development rules
- Inspect the existing repository before changing it.
- Follow the installed Next.js and React versions and existing architecture.
- Use TypeScript and the existing styling system.
- Use Server Components by default; add Client Components only for necessary
  browser interaction.
- Avoid unnecessary dependencies, duplicated code, and unrelated refactors.
- Use semantic HTML and consider accessibility and responsive behavior.
- Use the actual external reservation URL supplied by the project owner.
- Do not create fake booking flows or confirmation screens.

## Skill selection
Load relevant Skills for the task:
- `frontend-design`: general visual design and interface implementation.
- `japanese-ryokan-design`: Japanese hotel positioning, hospitality design,
  page hierarchy, photography, typography, and visual direction.
- `japanese-hotel-content`: Japanese hotel terminology, copywriting, translation,
  and factual review.
- `nextjs-project-development`: project-specific Next.js implementation and
  verification workflow.
- `vercel-react-best-practices`: React and Next.js performance.
- `web-design-guidelines`: UI, accessibility, and usability review.

Use only the Skills relevant to the task. Do not claim a Skill was loaded or
used unless its instructions were actually consulted.

## Verification and reporting
Run only checks supported by the repository's `package.json`.
Distinguish lint/type/build success from actual browser and visual verification.
Report changed files, checks performed, and any remaining unverified items.
