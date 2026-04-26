---
name: Vibrant Play
colors:
  surface: "#fbf8ff"
  surface-dim: "#d8d8f1"
  surface-bright: "#fbf8ff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f4f2ff"
  surface-container: "#edecff"
  surface-container-high: "#e6e6ff"
  surface-container-highest: "#e0e0fa"
  on-surface: "#181a2c"
  on-surface-variant: "#434656"
  inverse-surface: "#2d2f42"
  inverse-on-surface: "#f1efff"
  outline: "#747688"
  outline-variant: "#c4c5d9"
  surface-tint: "#124af0"
  primary: "#0040e0"
  on-primary: "#ffffff"
  primary-container: "#2e5bff"
  on-primary-container: "#efefff"
  inverse-primary: "#b8c3ff"
  secondary: "#705d00"
  on-secondary: "#ffffff"
  secondary-container: "#fcd400"
  on-secondary-container: "#6e5c00"
  tertiary: "#a7005b"
  on-tertiary: "#ffffff"
  tertiary-container: "#d40074"
  on-tertiary-container: "#ffebef"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#dde1ff"
  primary-fixed-dim: "#b8c3ff"
  on-primary-fixed: "#001356"
  on-primary-fixed-variant: "#0035be"
  secondary-fixed: "#ffe16d"
  secondary-fixed-dim: "#e9c400"
  on-secondary-fixed: "#221b00"
  on-secondary-fixed-variant: "#544600"
  tertiary-fixed: "#ffd9e3"
  tertiary-fixed-dim: "#ffb0c9"
  on-tertiary-fixed: "#3e001e"
  on-tertiary-fixed-variant: "#8e004c"
  background: "#fbf8ff"
  on-background: "#181a2c"
  surface-variant: "#e0e0fa"
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: "800"
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: "500"
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: "500"
    lineHeight: 24px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: "700"
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  margin-mobile: 20px
  gutter-mobile: 12px
---

## Brand & Style

The design system is built to evoke a sense of unbridled joy and energetic momentum. It targets a mobile-first audience looking for an escape that feels both polished and approachable. The personality is "hyper-friendly"—every interaction should feel like a physical, rewarding click or pop.

The design style is **Tactile / High-Contrast**. This approach combines the cleanliness of modern flat design with the "squishy" physical metaphors of skeuomorphism. Elements should appear to have physical weight and elasticity, using depth to communicate interactability. The goal is "visual juice"—a term used in game design to describe satisfying sensory feedback for every user action.

## Colors

The color palette for this design system is intentionally loud and saturated.

- **Electric Blue** serves as the primary action color, used for main navigation and primary confirmation states.
- **Bright Yellow** is the secondary accent, reserved for "joyful" moments like leveling up, rewards, or high-priority calls to action.
- **Vibrant Magenta** is used as a tertiary color to provide contrast against the blue/yellow foundation, ideal for special offers or rare items.

The background uses a soft, cool-tinted off-white to keep the interface feeling fresh, while the neutrals are deep navies rather than pure blacks to maintain a colorful, "non-corporate" atmosphere.

## Typography

This design system utilizes **Plus Jakarta Sans** for its entire type scale. The font was chosen for its soft, rounded terminals and modern geometric construction, which perfectly aligns with the playful brand personality.

Typography should be treated as a decorative element. Headlines use an Extra Bold weight with tighter letter spacing to create high-impact "blocks" of text. Body text remains medium-weight to ensure high readability against colorful backgrounds. All labels and buttons should use uppercase or heavy weights to maintain the energetic, "loud" tone of the game.

## Layout & Spacing

The layout philosophy follows a **Fluid Grid** model optimized for thumb-reachability. We use a 4-column grid for mobile handsets with generous 20px side margins to ensure content doesn't feel cramped against the bezel.

Spacing follows a 4px base unit. Interaction elements (cards and buttons) should use "Airy" padding (md/lg) to reinforce the friendly and accessible nature of the design system. Elements are vertically stacked with consistent 16px or 24px gaps to create a clear visual rhythm during fast-scrolling gameplay interactions.

## Elevation & Depth

Elevation in this design system is communicated through **Tactile Depth** and **Vibrant Shadows**. Rather than neutral grey shadows, we use "Color-Pop" shadows—low-positioned, high-opacity blurs that take the hue of the object casting them.

Buttons do not use traditional drop shadows; instead, they use a "3D Block" effect where a darker shade of the button color is placed 4-6px below the main surface, creating a chunky, pressed-down look when tapped. Cards use a soft, ambient glow to appear as if they are floating slightly above the background.

## Shapes

The shape language is characterized by **Generous Rounding**. There are no sharp corners in the design system.

The standard radius is 16px (rounded-lg) for primary interactive containers. Buttons and smaller chips utilize a "Pill" shape (fully rounded sides) to make them look more inviting and "touchable." This curvature helps differentiate game-specific UI from standard utility apps, reinforcing the fun and informal nature of the experience.

## Components

### Buttons

Buttons are the core of the experience. They must be large (minimum 56px height) with a 3D "extruded" bottom layer. When pressed, the button should translate 2-4px downwards to visually "snap" into the background. Text inside buttons should be Headline-md.

### Game Cards

Cards act as the primary container for game interactions. They feature a white or very light blue surface with a thick (2px) stroke in a slightly darker neutral shade. They should include a "header" area that can take on a primary or secondary background color to categorize content.

### Progress Bars

Bars should be thick and pill-shaped. The background of the bar is a semi-transparent version of the primary color, with the "fill" being a vibrant gradient. Add a small white "shine" or "glint" overlay to give the bar a glass-like, juicy texture.

### Chips & Badges

Used for currency or stats. These should always be pill-shaped with high-contrast backgrounds (e.g., Bright Yellow background with Dark Navy text). Icons within chips should be slightly oversized to maintain the playful aesthetic.

### Selection States

Checkboxes and radio buttons are replaced by "Toggle Cards." Selecting an item should result in a thick Electric Blue border and a subtle scale-up animation (1.05x) to provide immediate tactile feedback.
