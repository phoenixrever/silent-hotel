---
name: nextjs-project-development
description: >
  Implement and maintain this Next.js and TypeScript hotel presentation
  website. Use when creating or modifying App Router pages, layouts,
  components, navigation, metadata, images, fonts, responsive behavior,
  external reservation links, SEO, accessibility, or build verification.
  Follow the installed project versions and existing architecture.
---

# Next.js Project Development

## Mission

Implement maintainable, accessible, performant features for a Japanese onsen
hotel presentation website. This skill defines the project's development
workflow; it does not replace the installed Next.js documentation or the
React performance skill.

## 1. Project scope

The website presents:
- Hotel identity and overview.
- Hot springs.
- Guest rooms.
- Cuisine.
- Facilities.
- Access and contact information.

Reservations are handled by an external booking platform.

Do not implement user accounts, payment processing, room inventory,
availability management, internal booking forms, or order administration unless
the project owner explicitly changes the scope.

## 2. Inspect before changing

Before implementation, inspect:
1. `package.json` and lockfile.
2. Installed Next.js, React, and TypeScript versions.
3. Existing App Router structure.
4. Existing styling and component libraries.
5. Existing fonts, images, and asset conventions.
6. Existing metadata and SEO configuration.
7. Available scripts for linting, type checking, testing, and building.

Do not assume Tailwind CSS, a UI library, or a particular directory structure
is installed. Follow the actual repository.

## 3. Architecture

If the project uses App Router, follow its existing conventions.

A possible structure is:

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    onsen/page.tsx
    rooms/page.tsx
    cuisine/page.tsx
    facilities/page.tsx
    access/page.tsx
  components/
    layout/
    sections/
    ui/
  data/
  lib/
  types/
```

This is a reference structure, not a mandate. Create only directories that
provide a real organizational benefit.

Keep route files focused on composition. Extract reusable components when
there is meaningful reuse or a clear responsibility boundary.

Avoid both giant page components and premature abstraction.

## 4. Server and Client Components

Use Server Components by default.

Use Client Components only for browser-dependent interaction, such as:
- Mobile menu state.
- Interactive galleries or carousels.
- Tabs that require client-side state.
- Other controls that genuinely require browser interaction.

Keep the client boundary as small as practical. Do not mark an entire page
`"use client"` because one child component is interactive.

Do not use `useEffect` for values that can be calculated during rendering.
Do not add client-side state for static content.

## 5. TypeScript and component quality

- Keep props explicit and appropriately typed.
- Avoid `any`; use a precise type or `unknown` with narrowing.
- Keep components focused on one responsibility.
- Reuse shared layout and UI components where it reduces real duplication.
- Avoid unnecessary boolean prop combinations.
- Avoid duplicating hotel facts across multiple page components.
- Follow the repository's naming and formatting conventions.

Do not refactor unrelated files as part of a small feature.

## 6. Hotel content and configuration

Keep changeable hotel information in a suitable data/configuration location
when it is reused or maintained independently from layout.

Example:

```ts
export const hotelConfig = {
  name: "[ホテル名]",
  address: "[住所]",
  phone: "[電話番号]",
  reservationUrl: "",
} as const;
```

This is a placeholder structure. Replace values only with information supplied
or verified by the project owner.

Never invent hotel name, address, phone, room dimensions, room capacity,
facilities, spring quality, cuisine, prices, operating hours, or transport
information.

If information is missing, use an explicit placeholder or ask for confirmation.

## 7. External reservation links

Reservation actions must link to the real external booking provider URL.

Keep the URL in one configuration location rather than duplicating it across
components. If the URL is empty, do not render a broken link or invent one.

Example:

```tsx
type ReservationLinkProps = {
  href: string;
};

export function ReservationLink({ href }: ReservationLinkProps) {
  if (!href) return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      ご予約
    </a>
  );
}
```

Adapt markup and styling to the existing design system. Do not create a fake
booking form, fake availability search, or fake confirmation state.

## 8. Styling

Use the styling approach already present in the repository.

- Reuse existing design tokens and component conventions.
- Keep spacing, typography, and colors consistent.
- Avoid unnecessary global selectors.
- Avoid excessive `!important`.
- Do not add a second styling framework without a concrete reason.
- Keep responsive rules close to the component or design system convention
  already used by the project.

## 9. Images and fonts

Use `next/image` where appropriate and follow the installed Next.js version.

For images:
- Use real, authorized hotel assets where available.
- Provide meaningful `alt` text for informative images.
- Use empty alt text for purely decorative images.
- Provide dimensions or a stable aspect ratio.
- Reserve priority loading for the actual critical above-the-fold image.
- Avoid unnecessary eager loading.
- Check mobile crop and layout shift.
- Do not present placeholder photography as a real hotel facility.

For fonts:
- Inspect the current setup before changing it.
- Use `next/font` where appropriate for the installed version.
- Check Japanese glyph coverage.
- Limit unnecessary families and weights.
- Consider font loading cost and layout stability.

## 10. Metadata and SEO

Provide page-specific metadata for public pages.

Check:
- Accurate Japanese title and description.
- Appropriate canonical URL when the production domain is known.
- Open Graph metadata.
- Heading hierarchy.
- Descriptive image alternative text.
- Crawlable internal links.
- Accurate robots and sitemap configuration where applicable.

Do not invent hotel location, rating, awards, prices, reviews, or social URLs.
Structured data must contain only verified facts and must match visible page
content.

## 11. Accessibility and responsive behavior

Use semantic HTML:
- Links for navigation.
- Buttons for actions.
- Appropriate heading levels.
- Labels for form controls if any are introduced.

Check:
- Keyboard operation.
- Visible focus.
- Color contrast.
- Accessible names.
- Image alt text.
- Reduced-motion preferences.
- Touch target size.
- Mobile navigation behavior.
- Text wrapping and horizontal overflow.

Do not use clickable `div` elements when a button or link is appropriate.

## 12. Performance

Prioritize measurable issues:
- Oversized images.
- Unnecessary client JavaScript.
- Excessive Client Components.
- Font loading.
- Layout shifts.
- Third-party scripts.
- Duplicate dependencies.
- Data-fetching waterfalls.

Use `vercel-react-best-practices` for detailed React and rendering
performance guidance. Do not duplicate its entire rule set here.

Do not add libraries without a concrete need.

## 13. Verification

Use scripts that actually exist in `package.json`.

Common commands, only when supported:

```bash
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

After a change:
1. Run the relevant lint or type check.
2. Run the production build when appropriate.
3. Start the application and inspect the affected route when browser tooling
   is available.
4. Check both mobile and desktop layouts.
5. Report exactly what was and was not verified.

A successful build is not proof of visual correctness. Do not claim browser
verification if the page was not opened and inspected.

## 14. Implementation workflow

For each task:

1. Restate the requested outcome briefly if scope is ambiguous.
2. Inspect relevant files and existing conventions.
3. Identify the smallest appropriate change.
4. Implement without unrelated rewrites.
5. Run relevant checks.
6. Inspect the affected page when possible.
7. Summarize changed files, decisions, and verification results.

If requirements conflict with the existing architecture, explain the conflict
before making a large structural change.

## 15. Completion checklist

- [ ] Existing framework versions and conventions were checked.
- [ ] App Router conventions are followed where applicable.
- [ ] Server Components are the default.
- [ ] Client Components are limited to necessary interactions.
- [ ] Types are explicit and safe.
- [ ] No unrelated refactor was introduced.
- [ ] Hotel facts and reservation URLs are not fabricated.
- [ ] Images and fonts are appropriately optimized.
- [ ] Metadata is accurate.
- [ ] Accessibility and responsive behavior were checked.
- [ ] Relevant lint/type/build checks were run.
- [ ] Verification claims accurately describe what was tested.
