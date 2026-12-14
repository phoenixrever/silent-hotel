---
name: japanese-ryokan-design
description: >
  Design and review official websites for Japanese onsen hotels and ryokan.
  Use when planning page structure, visual direction, photography, typography,
  colors, navigation, or customer experience for traditional ryokan, luxury
  onsen resorts, modern hotels, and family-oriented properties.
---

# Japanese Ryokan Design

## Mission

Create a distinctive, credible website for the actual hotel—not a generic
Japanese-themed template. This skill defines hospitality-specific design
decisions. Use `frontend-design` for general interface design and implementation.

## 1. Establish the property's identity

Before proposing a visual direction, inspect the supplied hotel materials and
identify what is known about:

- Property type: traditional ryokan, luxury resort, modern onsen hotel,
  family-oriented hotel, or another clearly supported category.
- Location and surrounding environment.
- Architecture and interior style.
- Main guest segments.
- Distinctive facilities and experiences.
- Brand positioning and price positioning, if supplied.

Do not infer these facts from the word "onsen" alone. If essential information
is missing, ask for it or state the assumptions explicitly. Do not present
assumptions as facts.

## 2. Select a visual direction

Choose a direction that matches the property. These are starting points,
not fixed templates.

### Traditional ryokan
- Use restrained typography, natural materials, warm neutrals, and calm spacing.
- Let real architecture, rooms, gardens, and cuisine establish the atmosphere.
- Avoid making the site look dated or like a tourist brochure.

### Luxury onsen resort
- Use editorial composition, large authentic photography, controlled contrast,
  generous whitespace, and a limited color palette.
- Prioritize privacy, quality, and a sense of place when supported by the
  property's actual features.
- Avoid excessive gold decoration, ornamental patterns, and fake luxury effects.

### Modern onsen hotel
- Use clear grids, contemporary typography, simple navigation, and strong
  photography.
- Keep the interface clean without forcing traditional motifs into the design.

### Family-oriented hotel
- Make facilities, meal options, room capacity, access, and practical details
  easy to find.
- Use approachable visual language without sacrificing readability or quality.

Do not combine all four directions. Select one primary direction and explain
why it fits the supplied property.

## 3. Japanese hospitality design principles

### Ma and hierarchy
- Use whitespace to separate content and establish rhythm.
- Give important photography enough space.
- Avoid filling empty areas with decorative elements.
- Keep practical information easy to locate.

### Seasonality
- Use seasonal imagery only when it reflects the actual property or its region.
- Do not imply that cherry blossoms, autumn leaves, snow views, or seasonal
  events are available year-round.
- If imagery is seasonal, identify the season where useful.

### Materials and atmosphere
Use materials that are visible in or appropriate to the real property:
wood, stone, paper, linen, ceramics, greenery, or concrete. Do not add
artificial Japanese patterns or textures merely to signal "Japanese design."

### Trust and usability
Visitors should be able to understand:
- What kind of property this is.
- What the baths, rooms, dining, and facilities offer.
- Where the property is located.
- How to reach it.
- How to proceed to the external reservation service.

Visual sophistication must not hide essential information.

## 4. Photography requirements

Prioritize real, authorized property photography. Common image groups include:

1. Exterior and architecture.
2. Lobby and shared spaces.
3. Indoor baths and open-air baths.
4. Guest rooms.
5. Cuisine and dining spaces.
6. Gardens and surrounding landscape.
7. Seasonal scenes.

For every image:
- Confirm that it represents the actual property before presenting it as such.
- Preserve the subject when choosing a crop.
- Use consistent image treatment.
- Avoid unrelated stock images and images of other hotels.
- Use descriptive alternative text when the image conveys information.
- Use empty or clearly labeled placeholders when authentic assets are unavailable.

Never fabricate a view, room, bath, meal, or facility through image selection
or copy.

## 5. Typography and color

Choose typography based on brand positioning and readability.

Possible Japanese type directions:
- Noto Sans JP: neutral, modern body text and interfaces.
- Noto Serif JP: editorial or refined headings.
- Shippori Mincho: expressive Japanese serif headings.
- Zen Old Mincho: traditional editorial tone.

These are options, not mandatory dependencies. Check the project's existing
font setup, Japanese glyph coverage, loading cost, and available weights before
adding fonts.

Build a restrained palette around the property's real identity. Possible
families include warm white and wood, charcoal and stone, or forest green and
sand. Define reusable color tokens when the project architecture supports them.
Do not default to beige-and-gold for every ryokan.

## 6. Page-specific direction

### Homepage
Establish the property's identity quickly. A possible content sequence is:
- Hero image and property identity.
- Brand concept or distinctive experience.
- Hot springs.
- Guest rooms.
- Cuisine.
- Facilities or local experiences.
- Access.
- External reservation call to action.

Change the order to reflect the property's strongest verified selling point.

### Hot spring page
Show the actual baths and explain confirmed details. Distinguish indoor baths,
open-air baths, private baths, and other facilities accurately. Operating hours,
spring quality, source, temperature, circulation, and bathing restrictions must
come from verified property information.

### Guest room page
Present room type, authentic photographs, size, occupancy, bed/futon setup,
facilities, and view only when confirmed. Make differences between room types
easy to compare.

### Cuisine page
Use authentic food photography and confirmed meal details. Explain dining style,
meal plan, ingredients, and service only when supplied by the property.

### Access page
Prioritize the exact address, public transport, driving directions, parking,
shuttle information, and map. Do not invent travel times or shuttle schedules.

## 7. Navigation and external reservation

Use concise, familiar Japanese labels where the corresponding page exists:
- 温泉
- 客室
- お料理
- 館内施設
- 周辺観光
- アクセス
- ご予約

The site is a presentation website. Reservation calls to action must link to the
real external booking provider URL supplied by the project owner. Make it clear
when the visitor leaves the hotel website. Do not design fake booking forms,
availability widgets, or confirmation screens.

## 8. Responsive behavior and motion

Design mobile and desktop as deliberate layouts, not scaled copies.

Check:
- Mobile navigation and menu dismissal.
- Hero image crop at common viewport sizes.
- Japanese line wrapping and heading length.
- Button and link touch targets.
- Image aspect ratios and layout shifts.
- Section spacing and horizontal overflow.
- Visibility of the reservation action.

Use motion sparingly. Avoid scroll-jacking, long blocking transitions, constant
movement, and effects that interfere with reading. Respect
`prefers-reduced-motion`.

## 9. Design workflow

For each design task:

1. Inspect existing routes, components, styles, and available assets.
2. Read the supplied hotel facts and identify missing information.
3. State the property's positioning and proposed visual direction.
4. Define page purpose and information hierarchy.
5. Choose image treatment, typography, and color direction.
6. Implement with the project's existing conventions and `frontend-design`.
7. Review mobile and desktop behavior.
8. Run the UI review skill when the page is ready.

Do not start by replacing the whole site with a generic template.

## 10. Completion checklist

- [ ] Visual direction matches the supplied property information.
- [ ] The design is not a generic SaaS or generic Japanese template.
- [ ] Real hotel photography is used where available.
- [ ] Placeholder images are clearly treated as placeholders.
- [ ] Japanese text is readable at mobile sizes.
- [ ] Whitespace and hierarchy are intentional.
- [ ] Navigation and access information are easy to find.
- [ ] External reservation behavior is clear.
- [ ] No facility, view, service, or seasonal claim was invented.
- [ ] Motion does not impair usability.
