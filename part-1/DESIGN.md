# The Street Bakery: design system

## Idea
Her own work is the interface. Real videos and photos fill the screen; everything else stays out of the way.
- Phone: the first screen is one cake at a time, swiped sideways, like her reels.
- Computer: six tall films stand side by side. The one you point at opens wide.
No 3D, no stock pictures, no drawn cakes. Items without a real photo are shown as words.

## Colour (CSS variables in app/globals.css)
| Token | Value | Role |
|---|---|---|
| `--color-oxblood` | #4A0E16 | Main buttons, footer, custom cake band |
| `--color-rose` | #B3202C | Links, current page |
| `--color-blush` | #F6DAD5 | Notice strip, soft panels |
| `--color-icing` | #FFFFFF | Page background |
| `--color-walnut` | #2E1A16 | Text |
| `--color-cocoa` | #6B524B | Second-level text |
| `--color-line` | #EADBD6 | Borders |
| leaf / amber / danger | #2E6B45 / #8A5A00 / #A3161F | Success, warning, error |

## Type
- Script: Pinyon Script, for occasion words only. It echoes the lettering on the chef's reels. Never below 36px.
- Everything else: Hanken Grotesk 400 to 600, body 16px. Sentence case.

## Space and shape
- Gutter 20px phone, 40px computer. Sections 36px / 72px. Home stays under about 4 phone screens.
- Photos 3:4. Gallery tiles touch with 3px gaps. Product photos 6px corners. Buttons are pills. No shadows.

## Motion
- Videos are silent, 5 to 12 seconds, load only when on screen, and stop for reduced motion or data saver.
- Nothing else moves unless the visitor acts.

## Pictures
Photos come from the full-size originals on the bakery's public posts (2268 to 4032 px). They are scaled down, with a
small contrast lift and light sharpening. Nothing is drawn in or invented. Video stills also get light noise removal.
