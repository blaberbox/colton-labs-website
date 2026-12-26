# Colton Labs brand guidelines

Version 1.0 · Web, product and marketing

[Colton Labs](https://coltonlabs.com/) · [MorePerCart](https://morepercart.com/) · [Variant Lister](https://coltonlabs.com/variant-lister.html)

## Colton Labs

**We build apps for Shopify.** Independent software studio based in Arizona.

### What we make

Colton Labs builds Shopify apps for merchants. MorePerCart helps shoppers find useful additions to a cart. Variant Lister is designed to show colors and other options directly in a collection.

### Wordmark

Write Colton Labs as two words in title case. Set both in upright Inter Semibold. Use Ink for Colton and Bronze for Labs. On Forest, use white and Sand. In one color, use Ink or white throughout.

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
| Ink | #251D17 | Headings and primary buttons |
| Bronze | #90603B | Wordmark accent and short labels |
| Forest | #143832 | Demo panels and calculators |
| Sand | #EFD0A9 | Accents on Forest |
| Paper | #F8F5EF | Main page background |
| White | #FFFFFF | Cards and text on dark panels |
| Muted | #64594E | Secondary copy on light surfaces |
| Rule | #DED5CB | Dividers and subtle borders |

### Pair colors by role

Use Ink or Muted on Paper and white on Forest. Keep Sand on dark panels. Check at least 4.5 to 1 contrast for normal text and 3 to 1 for large text. Pair color changes with a label or icon.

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
