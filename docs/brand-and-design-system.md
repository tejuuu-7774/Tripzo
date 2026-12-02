# Brand and design system

## Brand foundation

- Name: **Tripzo**
- Phrase: **Tripzo it.**
- Position: travel discovery and booking
- Personality: adventurous, intelligent, friendly
- Visual language: modern editorial travel-tech

## Logo exploration

All three directions are original vector constructions suitable for refinement.

1. **Route Pin — selected direction.** A soft destination pin contains two converging route planes and a citrus focal point. It reads as place, movement, and discovery at 16 px, and its curved silhouette balances the geometric wordmark. Implemented in the site header.
2. **Open Horizon.** A coral rising sun crossing a midnight horizon, with the negative-space road forming a subtle T. Strong for editorial storytelling but less distinctive as a tiny app icon.
3. **Trip Loop.** A continuous line creates a T and an orbit. It conveys planning and return journeys, but risks resembling generic itinerary tools.

Selection is a proposed design direction, not final owner approval. Before public use: perform trademark, domain, social handle, and visual-similarity checks.

## Colour tokens

| Role           | Daylight                 | Midnight                   |
| -------------- | ------------------------ | -------------------------- |
| Background     | Warm Cream `#FFF8F1`     | Midnight Ink `#17182F`     |
| Surface        | White `#FFFFFF`          | Elevated `#25263D`         |
| Strong surface | `#FFF1E7`                | `#30314B`                  |
| Text           | Midnight Ink `#17182F`   | `#FFFAF4`                  |
| Muted          | `#66657A`                | `#B7B6C6`                  |
| Border         | `#E6DDD6`                | `#3D3E57`                  |
| Primary        | Electric Coral `#FF5A5F` | accessible coral `#FF777B` |
| Accent         | Citrus Green `#C8F169`   | Citrus Green `#C8F169`     |

Coral is the primary action and brand signal; citrus is a sparing highlight, never body text on light backgrounds. Dark mode is designed, not inverted. System mode follows `prefers-color-scheme`; the explicit choice persists in local storage through `next-themes`, without reload.

## Type and geometry

- Display: Manrope, weight 750–800, tight tracking for expressive headlines.
- Interface/body: DM Sans, 16 px default, 1.5–1.65 line height.
- Spacing uses a 4 px base: 4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 96.
- Radius: 12 px controls, 20 px cards, 32 px hero/editorial panels, pill only for compact choices.
- Shadows are broad and low contrast. Borders remain visible in both themes.

## Component principles

- The global search keeps category, destination, dates, travellers, and action in a stable order.
- Cards always surface type/location, clear title, trust signal, and complete price context.
- Buttons use verbs; destructive actions are never colour-only.
- Loading uses geometry-matched skeletons. Empty states explain why and provide one useful next action. Errors preserve input and distinguish retryable provider failures from validation.
- Booking uses a visible progress indicator and a persistent, itemised order summary.
- Forms have visible labels, programmatic errors, forgiving input formats, and 44 px minimum targets.

## Screen inventory

Implemented responsive design families cover: homepage and navigation; explore and destinations; hotel, flight, and experience search/results/details; checkout and confirmation; login/registration/profile entry; dashboard, trips, bookings, and saved items; assistant and itinerary prompts; admin overview/inventory/bookings/users. Data-driven foundations intentionally share page primitives so visual decisions remain consistent.
