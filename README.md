# The Daily Read — Article App with Sponsored Ads

A Vue 3 article listing application featuring integrated sponsored ads at prime number positions, built for a digital media company.

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | Vue 3 (Composition API) |
| Build tool | Vite 5 |
| Unit tests | Vitest + @vue/test-utils |
| E2E tests | Playwright |
| Component docs | Storybook 8 |
| Container | Docker + nginx |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
npm install
npm run dev
# App runs at http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## Sponsored Ads Logic

Ads are inserted into the article list at **1-based positions that are prime numbers greater than 3**.

Prime positions used: **5, 7, 11, 13, 17, 19, 23, 29, ...**

> Note: Position 3 is excluded per spec ("di atas 3" = above/greater than 3).

### Example (first 15 items in merged list)

| Position | Content |
|---|---|
| 1 | Article |
| 2 | Article |
| 3 | Article |
| 4 | Article |
| **5** | **Ad (prime)** |
| 6 | Article |
| **7** | **Ad (prime)** |
| 8 | Article |
| 9 | Article |
| 10 | Article |
| **11** | **Ad (prime)** |
| ... | ... |

Implementation lives in `src/composables/useArticles.js`:
- `getPrimesAbove3(limit)` — sieve-based prime generator
- `mergeWithAds(articles, ads)` — merges two arrays using prime positions

---

## Project Structure

```
src/
├── assets/
│   └── main.css              # Global design tokens & resets
├── components/
│   ├── AppHeader.vue         # Sticky site header with navigation
│   ├── ArticleCard.vue       # Regular article card
│   ├── SponsoredCard.vue     # Sponsored/ad card (visually distinct)
│   ├── ArticleList.vue       # Grid list renderer
│   ├── LoadingSkeleton.vue   # Shimmer loading placeholder
│   ├── ErrorState.vue        # Error + retry UI
│   ├── *.stories.js          # Storybook stories per component
│
├── composables/
│   └── useArticles.js        # Data fetching + ad merge logic
│
├── __tests__/
│   ├── useArticles.test.js   # Unit tests for prime/merge logic
│   ├── ArticleCard.test.js   # Component tests
│   └── SponsoredCard.test.js # Component tests
│
├── App.vue                   # Root component
└── main.js                   # App entry point

e2e/
└── app.spec.js               # Playwright end-to-end tests

.storybook/
├── main.js                   # Storybook configuration
└── preview.js                # Global decorators & CSS imports
```

---

## Testing

### Unit Tests (Vitest)

```bash
npm run test:unit          # Run once
npm run test:unit:watch    # Watch mode
```

Tests cover:
- `getPrimesAbove3` — correctness, edge cases, exclusions
- `mergeWithAds` — ad placement, article preservation, ID uniqueness
- `ArticleCard` — rendering, events, state classes
- `SponsoredCard` — rendering, badge presence, CTA

### End-to-End Tests (Playwright)

```bash
# Start dev server first in another terminal: npm run dev
npm run test:e2e
npm run test:e2e:ui    # Interactive UI mode
```

E2E tests cover:
- Header and navigation visibility
- Loading skeleton display
- Article list rendering after data load
- Sponsored card presence and badge text
- Ad at position 5 (first prime > 3)
- Error state display and retry behavior

---

## Storybook

```bash
npm run storybook          # Dev server at http://localhost:6006
npm run build-storybook    # Build static docs
```

Stories available for:
- **ArticleCard** — Default, Bookmarked, Liked, LongTitle, ShortSummary, HighLikes, ZeroLikes
- **SponsoredCard** — Default, LongTitle, HighLikes
- **ArticleList** — Default (mixed), OnlyArticles, Empty
- **LoadingSkeleton** — Default, Three, Twelve

---

---

## Design Decisions

### Visual Differentiation of Sponsored Ads

Sponsored cards differ from regular articles by:
- **Golden banner strip** at the top with "Sponsored" label and star icon
- **Warm yellow background** (`#fffbf0`) vs white for regular cards
- **Golden border** (1.5px) instead of subtle shadow
- **"Learn More" CTA** button in gold instead of "Read more" in red
- No like/bookmark interactions (ads are not user-interactive)

### Component Architecture

Each component is isolated and receives all data via props, emitting events upward. The `useArticles` composable handles all state and side effects, keeping components pure and easy to test.
