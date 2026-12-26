# Colton Labs brand guidelines

Version 2.0 · Web, product and marketing

[Colton Labs](https://coltonlabs.com/) · [MorePerCart](https://morepercart.com/) · [Variant Lister](https://coltonlabs.com/variant-lister.html)

## Colton Labs

**We build apps for Shopify.** Independent software studio based in Arizona.

### What we make

Colton Labs builds Shopify apps for merchants. MorePerCart helps shoppers find useful additions to a cart. Variant Lister is designed to show colors and other options directly in a collection.

### Wordmark

Write Colton Labs as two words in title case. Set both in upright Inter Semibold. Use Navy for Colton and Blue for Labs. On Navy, use white with a light blue accent. In one color, use Ink or white throughout.

### Space and scale

Keep at least the height of the capital C clear on all sides. Use 24 px in a desktop header and 20–23 px on compact screens. Never stretch, outline or split the name across lines.

## One type family

Use Inter across the website, app marketing, guides and calculators. Keep headings upright. Use color to emphasize one phrase, as in “We build apps for Shopify.”

| Role | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Hero | 36–72 px | 600 | 1.07 | −0.04 em |
| Section title | 32–58 px | 600 | 1.07 | −0.03 to −0.035 em |
| Card title | 24–34 px | 600 | 1.15 | −0.02 em |
| Body | 16–17 px | 400 | 1.65 | Normal |
| Button | 15–16 px | 500–600 | 1.4 | Normal |
| Short label | 10–12 px | 600 | 1.4 | +0.12 to +0.16 em |

### Web implementation

Use the same local Inter variable font as MorePerCart. Preload the WOFF2 file once. Use Arial and sans-serif as fallbacks. Keep the SIL Open Font License with the font when sharing it.

```css
@font-face {
  font-family: Inter;
  src: url("/fonts/inter.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}
body { font: 400 16px/1.65 Inter, Arial, sans-serif; }
h1 { font: 600 clamp(36px, 5.25vw, 72px)/1.07 Inter, Arial, sans-serif; letter-spacing: -.04em; }
.wordmark { font: 600 24px Inter, Arial, sans-serif; letter-spacing: -.02em; }
```

[Font file](https://coltonlabs.com/fonts/inter.woff2) · [License](https://coltonlabs.com/fonts/Inter-LICENSE.txt)

## Color and contrast

| Color | HEX | Use |
| --- | --- | --- |
| Midnight navy | #0B1530 | Studio wordmark and panels |
| Action blue | #0071E3 | Primary actions and Labs |
| Ink | #1D1D1F | Body copy and interface labels |
| Mist | #F5F5F7 | Light page backgrounds |
| White | #FFFFFF | Cards and text on Navy |
| Success | #08744C | Confirmed outcomes |
| Orange | #FF7A1A | MorePerCart accent |
| Mint | #B5F4CC | Variant Lister accent on Navy |

### Contrast and supporting colors

Use #0066CC for links on white and #505761 for supporting text. Keep Orange and Mint out of body copy. Pair status colors with labels. Check 4.5 to 1 contrast for normal text and 3 to 1 for controls and large text.

### Shared CSS variables

```css
/* Colton Labs shared palette, version 2.0 */
:root {
  --cl-navy: #0B1530;
  --cl-blue: #0071E3;
  --cl-ink: #1D1D1F;
  --cl-mist: #F5F5F7;
  --cl-white: #FFFFFF;
  --cl-orange: #FF7A1A;
  --cl-mint: #B5F4CC;
  --cl-success: #08744C;
  --cl-link: #0066CC;
  --cl-muted: #505761;
  --cl-rule: #D2D2D7;
  --cl-font: Inter, Arial, sans-serif;
}
```

## Show the software

**Illustrative cart sequence** — Add a $285 bag, open the drawer, add $145 sunglasses and show free shipping at $430 against a $400 threshold.

### Product photography

Use product-only photography with warm light, simple backdrops and consistent angles. AI-generated products are fine. Exclude people and hands. Keep the app control, rule and result visible.

### Motion with a purpose

Show one decision per loop. Allow 7–11 seconds for an action and its result. Use muted inline video, a still poster and a visible pause control. Pause offscreen and start with a still for reduced motion or data saving.

### Label the example

Identify sample prices and planned features. Keep real screenshots distinct from illustrative demos and avoid implying that sample results came from a merchant.

## Voice and layout

**Example** — Merchant calculator / What should free shipping cost you? / Calculate a shipping goal

### Write for a merchant

Name the task and show what changes. Say “A $285 bag leaves $115 to reach free shipping” instead of “Maximize every opportunity.” Use sentence case. Spell the app names MorePerCart and Variant Lister.

### Build the page

Use one clear headline and one primary action. Set copy beside a demo on wide screens and stack copy first on phones. Keep the main column within 1,210 px. Use 16–22 px card corners, soft borders and generous spacing.

### Check before publishing

Confirm app availability and pricing against current documentation. Test at 320, 390, 768 and 1,440 px. Check keyboard focus, 44 px touch targets, captions, alternative text and reduced motion. Verify the published links and page title.

[Merchant guides](https://coltonlabs.com/guides.html) · Review these standards when the typography, palette or product positioning changes.

## One family, three marks

This master guide governs all three brands. The product supplements cover app-specific naming, imagery and examples. Keep Inter, spacing, controls and color roles consistent across marketing pages.

**Colton Labs** — Studio and merchant education. Use #0071E3 on Labs against white.

**MorePerCart** — Cart rewards and product pairings. Use #FF7A1A on Per against white.

**Variant Lister** — Collection merchandising. Use #B5F4CC on Lister against Navy. On light surfaces, use Blue on Lister and reserve Mint for the icon or selected state.

### What stays shared

Use Inter, blue primary actions, a neutral canvas and consistent spacing across all three brands. Keep one product accent per example. Leave Shopify admin controls native and respect the merchant’s storefront theme.

### How to extend the system

Give the next app a distinct name, icon and one accent. Test it on light and dark backgrounds. Update the master palette and both website stylesheets together, then revise the product supplements.

Use the Colton Labs repository’s `brand.css` as the shared reference. The MorePerCart website carries the same file. Check the product guides in each app repository under `docs/brand/`.
