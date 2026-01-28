# Shard

A premium glassmorphism theme with crystalline shards and dynamic background animations. Features theme-aware color systems, luxurious typography, and smooth liquid glass effects.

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
- **Mouse Parallax**: Smooth parallax effects on background elements that respond to cursor movement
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

1. Place the `Shard` folder in your Spicetify themes directory:
   - **Linux/macOS**: `~/.config/spicetify/Themes/Shard`
   - **Windows**: `%APPDATA%/spicetify/Themes/Shard`

2. Apply the theme:
   ```bash
   spicetify config current_theme Shard
   spicetify apply
   ```

## Customization

### Switching Color Schemes

Edit the `color.ini` file to use different color presets. The active color scheme automatically determines:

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

- Parallax effects respect `prefers-reduced-motion` system preference
- Shard count auto-adjusts based on viewport size
- Animations use `will-change` for optimal GPU rendering
- Background cracks are throttled and pooled for efficiency

## Technical Details

### Theme Detection

The theme automatically detects the active color scheme by analyzing button colors from `color.ini`. This enables:

- Per-theme background appearance
- Dynamic hue extraction for crack colors
- Cohesive visual consistency

### Background Animations

- **Floating Shards**: Parallax-enabled crystalline fragments with smooth floating animations
- **Glass Cracks**: Pulsing fracture patterns that blend theme colors
- **Glow Layers**: Soft radial gradients for depth and atmosphere

### Typography System

Uses CSS custom properties for centralized font management:

- Universal font application (excluding lyrics)
- Separate lyrics styling for readability
- Hero text with animated gradients on headings
- Entity header scaling with line clamping

## Browser Compatibility

- **Chrome/Chromium**: Full support
- **Firefox**: Full support (webkit prefixes included)
- **Safari**: Full support with `-webkit-` prefixes

## Credits

Created with inspiration from:

- Glassmorphism design trends
- Premium UI/UX practices
- Text theme typography system
- Spicetify community themes

## License

This theme is provided as-is for personal use with Spicetify.
# spicetify-shard-theme
