# Task: Build a Multilingual Japanese Onsen Ryokan Official Website

You are a senior frontend engineer, UI/UX designer, and Japanese hospitality website specialist.

Build a production-quality, multilingual official website for a Japanese onsen hotel / ryokan using Next.js.

The website must provide an authentic Japanese hospitality experience while supporting international visitors.

# 1. Before Starting

Before writing any code:

1. Read and follow the existing `copilot-instructions.md`.
2. Inspect the existing project structure and configuration.
3. Identify available Agent Skills and read their instructions.
4. Use relevant Skills for frontend design, Next.js, React, accessibility, performance, and SEO.
5. Inspect `package.json` before assuming framework versions or dependencies.
6. Reuse existing configurations and components where appropriate.

Do not create duplicate instruction files or unnecessary Skills.

Do not start coding before understanding the existing project.

# 2. Project Objective

Create an elegant official website for a Japanese onsen ryokan.

Target audiences:
- Japanese domestic travelers
- English-speaking international travelers
- Chinese-speaking international travelers

The website should communicate Japanese hospitality, traditional culture, relaxation, and premium accommodation.

It must look like a genuine Japanese boutique ryokan or luxury onsen hotel website, not a generic tourism template.

# 3. Multilingual Requirements (i18n)

Support three languages:

- Japanese: `ja` (default)
- English: `en`
- Simplified Chinese: `zh`

Use `next-intl` with Next.js App Router unless the existing project has a suitable internationalization solution.

## URL Structure

Use locale-based routing:

- Japanese: `/`
- English: `/en`
- Simplified Chinese: `/zh`

All pages must support the same locale structure.

Examples:

- `/onsen`
- `/en/onsen`
- `/zh/onsen`

## Language Switcher

Implement a language selector in the global header.

Requirements:

- Display the current language clearly.
- Allow switching between Japanese, English, and Chinese.
- Preserve the current page when switching languages.
- Preserve relevant URL parameters when possible.
- Do not redirect every language switch to the homepage.
- Work correctly on desktop and mobile.

## Translation Architecture

Organize translations in separate files:

- `messages/ja.json`
- `messages/en.json`
- `messages/zh.json`

Requirements:

- All customer-facing text must use the translation system.
- Do not hardcode UI text directly inside components.
- Use structured translation keys.
- Avoid duplicated translation content.
- Keep translation files maintainable and scalable.
- Support future additional languages without redesigning the architecture.

## Translation Quality

Japanese:
- Natural Japanese used by professional ryokan and hotel websites.
- Appropriate honorific expressions and hospitality terminology.
- Avoid literal translations from English or Chinese.

English:
- Natural, polished hospitality English.
- Suitable for international hotel guests.
- Avoid awkward literal translations.

Simplified Chinese:
- Natural, fluent Simplified Chinese.
- Suitable for Chinese-speaking travelers.
- Avoid Japanese sentence structures translated directly into Chinese.

Do not use automatic word-for-word translation as final customer-facing copy.

## SEO and Localization

Implement multilingual SEO:

- Locale-specific page titles and descriptions.
- Correct canonical URLs.
- `hreflang` alternate links for supported languages.
- Appropriate Open Graph metadata.
- Localized metadata for each page.
- Correct HTML language attributes.

# 4. Website Structure

Implement the following pages in all three languages.

## Home

- Full-screen or prominent hero photography.
- Hotel introduction.
- Onsen highlights.
- Guest room highlights.
- Japanese cuisine introduction.
- Seasonal scenery.
- Hotel facilities.
- Access information.
- Reservation call to action.

## Onsen

- Hot spring introduction.
- Indoor baths.
- Outdoor baths (露天風呂).
- Bathing atmosphere and photography.
- Hot spring experience information.

## Rooms

- Room categories.
- Room photography.
- Room descriptions.
- Room amenities.

## Cuisine

- Japanese cuisine introduction.
- Seasonal Kaiseki dining.
- Food photography.
- Dining atmosphere.

## Facilities

- Hotel facilities.
- Lounge and relaxation spaces.
- Guest services.

## Access

- Hotel location.
- Transportation guidance.
- Map placeholder.
- Parking information.

All pages must share a consistent global header, navigation, footer, and reservation button.

# 5. Visual Design

Design direction:

- Japanese minimalism.
- Refined traditional aesthetics.
- Natural materials and textures.
- Warm, understated colors.
- Elegant Japanese typography.
- Generous whitespace.
- High-quality photography.
- Sophisticated visual hierarchy.

The website should feel calm, premium, authentic, and welcoming.

Avoid:

- Generic SaaS design.
- Excessive gradients.
- Excessive rounded cards.
- Unnecessary shadows.
- Overly complicated animations.
- Crowded layouts.
- Generic AI-generated website aesthetics.

Pay special attention to the homepage hero section.

The first screen must immediately communicate the atmosphere and quality of the ryokan.

## Multilingual Layout Adaptation

Do not assume all languages have the same text length.

Ensure:

- Navigation works with longer English labels.
- Chinese typography is visually balanced.
- Japanese typography uses appropriate font fallbacks.
- Buttons and headings do not overflow.
- Mobile layouts remain usable across all languages.
- Language switching does not break the layout.

# 6. Technical Requirements

- Next.js App Router.
- TypeScript.
- Tailwind CSS if appropriate for the existing project.
- `next-intl` for internationalization.
- Reusable React components.
- Maintainable directory structure.
- Responsive design.
- Next.js Image optimization where appropriate.
- Semantic HTML and accessibility.
- Basic SEO and multilingual metadata.
- Avoid unnecessary dependencies.

Use a clean architecture that separates:

- Components
- Pages and layouts
- Translation messages
- Data
- Utilities
- Styles

Follow current Next.js best practices and the installed Skills.

# 7. Content and Data Rules

CRITICAL: Never invent actual hotel information.

Do not fabricate:

- Hotel name.
- Address.
- Telephone number.
- Room names or room counts.
- Hot spring properties or ingredients.
- Cuisine details.
- Prices.
- Business hours.
- Transportation information.
- Awards.
- Reviews.
- Reservation platform URLs.

When information is unavailable:

- Use clearly identifiable placeholders.
- Keep the content structure ready for real data.
- Do not present fictional details as verified facts.

Generic placeholder copy is acceptable for layout development, provided it does not imply unverified factual claims.

# 8. Reservation Functionality

This is an official hotel presentation website, NOT an online booking system.

Reservation buttons must redirect visitors to an external reservation platform.

Do not implement:

- User registration or login.
- Online payment.
- Room inventory management.
- Real-time availability.
- Internal reservation management.
- Administrative dashboards.

The reservation button and related labels must be localized.

If the external reservation URL is unavailable, use an identifiable placeholder.

Do not invent a real reservation URL.

# 9. Development Workflow

Follow this sequence:

1. Inspect the existing repository and installed Skills.
2. Establish the visual direction and design system.
3. Plan the multilingual routing architecture.
4. Configure Next.js and next-intl.
5. Create translation files for Japanese, English, and Simplified Chinese.
6. Implement global layout, navigation, footer, and language switcher.
7. Build the Japanese homepage first.
8. Implement the English and Chinese versions using the same component architecture.
9. Implement the remaining pages.
10. Add multilingual SEO.
11. Optimize responsive layouts.
12. Check accessibility and performance.
13. Run TypeScript checks and production builds.
14. Fix errors and refine the visual presentation.

Do not stop after creating a plan. Continue implementing the actual website.

# 10. Quality Requirements

Before considering the project complete, verify:

- All three languages work.
- All routes resolve correctly.
- Language switching preserves the current page.
- No untranslated hardcoded UI strings remain.
- No broken navigation links.
- No layout overflow in any language.
- Desktop and mobile layouts work.
- Metadata is localized.
- `hreflang` is correctly configured.
- Reservation links use the configured external URL.
- TypeScript checks pass.
- Production build succeeds.

# 11. Execution Rules

- Make reasonable technical decisions independently.
- Do not ask unnecessary questions.
- Do not overwrite existing configurations without inspection.
- Do not introduce unnecessary dependencies.
- Do not implement features outside the defined scope.
- Prioritize visual quality, maintainability, and Japanese hospitality aesthetics.
- Keep all three languages architecturally consistent.

Start by inspecting the existing project and installed Agent Skills, then proceed with implementation.

# Additional Requirements: CMS and Customer Inquiry

## 1. Headless CMS

Integrate Sanity CMS with the Next.js application.

Use Sanity Studio as the hotel content management backend.

The CMS must support:

- Staff authentication and account management.
- Role-based permissions where supported by the CMS plan.
- Hotel information management.
- Room information and photography.
- Cuisine and seasonal menu management.
- Onsen information management.
- Facilities management.
- Image uploads and image management.
- News and announcements.
- Events and promotional campaigns.
- Draft and published content states.
- Scheduled publishing where supported.

Staff must be able to manage website content without modifying source code.

## 2. Multilingual Content Management

All CMS-managed content must support:

- Japanese (ja)
- English (en)
- Simplified Chinese (zh)

Requirements:

- Manage translations for the same content entry.
- Clearly identify missing translations.
- Support localized titles, descriptions, images, and other content fields.
- Prevent incomplete translations from accidentally displaying incorrect language content.
- Keep content relationships consistent across languages.

## 3. Customer Inquiry Form

Implement a multilingual customer inquiry form.

Fields:

- Name
- Email address
- Telephone number (optional)
- Inquiry category
- Message
- Privacy policy agreement

Requirements:

- Localized validation messages.
- Server-side input validation.
- Spam protection and rate limiting.
- Secure form submission.
- Send inquiry notifications to the hotel's configured email address.
- Display localized success and error messages.
- Never expose email service API keys in frontend code.

Use Next.js Server Actions or Route Handlers and a suitable email delivery service such as Resend.

Do not store sensitive customer information in public CMS documents.

If inquiry history management is required in the future, design the system so a database or CRM can be integrated independently.

## 4. Reservation System

Do not implement an internal reservation system.

Do not implement room inventory, availability checks, bookings, or payments.

Reservation buttons must redirect to the hotel's configured external reservation platform.

Support different reservation URLs by locale if necessary.

## 5. Architecture

Use:

- Next.js App Router
- TypeScript
- next-intl
- Sanity CMS
- next-sanity
- Resend or an equivalent email delivery service
- Vercel deployment

Do not introduce Java, Spring Boot, PostgreSQL, MySQL, Redis, or an ORM unless a clearly justified requirement emerges.

Keep CMS content management, customer inquiry processing, and public website rendering logically separated.

Do not invent hotel information, contact addresses, API credentials, or external service URLs. Use environment variables and clearly documented placeholders.