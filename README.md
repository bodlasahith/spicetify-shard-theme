# Shard

A glassmorphism theme for Spotify (via Spicetify): frosted-glass panels over slowly floating crystalline shards, in four color schemes.

![Shard, Crystal scheme](images/crystal.png)

**Install:** Spicetify Marketplace → Themes → **Shard** (once listed), or see [Installation](#installation).

**Technically interesting:** `theme.js` works out which scheme is active by reading the `--spice-button` color Spicetify generates from `color.ini`, then retints the animated background cracks to match, so one stylesheet serves all four schemes.

## Features

- **Glassmorphism Design**: Premium frosted glass aesthetic with blur and transparency effects
- **Dynamic Background Shards**: Animated crystalline fragments that shift based on selected color theme
- **Theme-Specific Colors**: 4 unique color schemes with distinct visual identities:
  - **Crystal**: Purple and cyan gradient with sharp contrast
  - **Obsidian**: Elegant black with luxurious gold accents
  - **Aurora**: Deep purple and bright cyan with vibrant energy
  - **Frost**: Light pastel blues for a frosted aesthetic
- **Adaptive Animations**: Background cracks pulse with theme-specific hues for cohesive visual experience
- **Custom Typography**: Premium fonts (Space Grotesk, Unbounded) with gradient text animations
- **Liquid Glass Opacity**: Consistent transparency hierarchy for improved readability while maintaining visual depth

## Color Schemes

### Crystal

A vibrant purple and cyan combination with sharp angular accents. Perfect for users who enjoy bold, contrasting colors.
![Crystal](images/crystal.png)

### Obsidian

Pure black elegance with warm gold accents. A sophisticated, premium aesthetic that's easy on the eyes.
![Obsidian](images/obsidian.png)

### Aurora

Deep purples meeting bright cyan for a dynamic, high-energy look. Ideal for users who want maximum visual impact.
![Aurora](images/aurora.png)

### Frost

Soft pastel blues and light accents. A calming, frosted glass aesthetic perfect for extended listening sessions.
![Frost](images/frost.png)

## Installation

### Option A: Spicetify Marketplace

Open Marketplace in Spotify → Themes → search **Shard** → Install, then pick a color scheme there. (Pending listing.)

### Option B: manual

1. Clone into your Spicetify Themes folder as `Shard`:

   ```bash
   # Linux/macOS
   git clone https://github.com/bodlasahith/spicetify-shard-theme.git ~/.config/spicetify/Themes/Shard
   # Windows (PowerShell)
   git clone https://github.com/bodlasahith/spicetify-shard-theme.git "$env:APPDATA\spicetify\Themes\Shard"
   ```

2. Apply it with a color scheme (`Crystal`, `Obsidian`, `Aurora` or `Frost`):

   ```bash
   spicetify config current_theme Shard color_scheme Crystal
   spicetify config inject_css 1 replace_colors 1 inject_theme_js 1
   spicetify apply
   ```

## Customization

### Switching Color Schemes

```bash
spicetify config color_scheme Obsidian
spicetify apply
```

You can also edit a scheme's colors in `color.ini`. The active color scheme automatically determines:

- UI accent colors
- Background shard hues
- Crack animations
- Text highlights

### Modifying Font Variables

In `user.css`, adjust the font variables in `:root`:

```css
:root {
  --font-family: "Space Grotesk", "Circular", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-family-header: "Unbounded", "Space Grotesk", sans-serif;
  --font-size: 14px;
  --font-size-lyrics: 32px;
  --font-size-multiplier-header: 3.5;
  --font-weight: 500;
  --line-height: 1.6;
}
```

### Adjusting Glass Blur

Modify the glassmorphism intensity:

```css
:root {
  --shard-blur: blur(32px) saturate(160%);
}
```

## Performance Notes

- Respects the OS "reduce motion" setting (`prefers-reduced-motion`): animations stop
- Shard count scales with window size (capped at 28)
- Floating shards use `will-change` for GPU compositing

## Technical Details

### Theme Detection

The theme automatically detects the active color scheme by analyzing button colors from `color.ini`. This enables:

- Per-theme background appearance
- Dynamic hue extraction for crack colors
- Cohesive visual consistency

### Background Animations

- **Floating Shards**: Crystalline fragments with randomized size, position and slow floating animations
- **Glass Cracks**: Pulsing fracture patterns that blend theme colors
- **Glow Layers**: Soft radial gradients for depth and atmosphere

### Typography System

Uses CSS custom properties for centralized font management:

- Universal font application (excluding lyrics)
- Separate lyrics styling for readability
- Hero text with animated gradients on headings
- Entity header scaling with line clamping

## Compatibility

Built for the Spotify desktop app with Spicetify (Spotify's client is Chromium-based).

## Credits

Created with inspiration from:

- Glassmorphism design trends
- Premium UI/UX practices
- Text theme typography system
- Spicetify community themes

## License

This theme is provided as-is for personal use with Spicetify.
# spicetify-shard-theme
