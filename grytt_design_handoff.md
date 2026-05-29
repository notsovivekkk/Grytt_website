# Grytt Design Handoff

Grytt is a dark-first app with a single brand color. The canvas is pure black `#000000`, and exactly one color does all the emotional work: **STRYV orange `#FF3C00`**. Everything else is greyscale. That restraint is the brand — it reads gritty and focused, like a gym at night. If your website sprinkles orange everywhere, you'll break it. Color is earned: CTAs, streaks, active states, "you did it" moments. Nowhere else.

The app ships theme: 'dark' as default and the splash/icon background is black. A light theme exists but it's the secondary skin. **Build the website dark-first.**

## Colors (the essentials)

| Role | Value |
| :--- | :--- |
| **Brand accent** | `#FF3C00` |
| **Primary CTA gradient** | `#FF3700` → `#992100` (horizontal) |
| **Background** | `#000000` |
| **Surface (cards)** | `#1A1A1A` → raised `#1E1E1E` → info strip `#242424` |
| **Text** | `#FFFFFF` primary · `#808080` secondary · `#444444` tertiary |
| **Success / Error / Warning** | `#4CAF50` / `#FF4444` / `#FFA500` |
| **Gains/loss deltas** | `#4ade80` up · `#F87171` down |
| **"Share to story"** | Instagram gradient `#833AB4` → `#FD1D1D` → `#FCAF45` |

> ⚠️ **Inconsistency note:** The app code uses both `#FF3C00` and `rgba(255,69,0,…)` for the accent. Standardize on the web by using **`#FF3C00`** and deriving tints with opacity.

## Typography

Three primary fonts for the web:

1. **Inter** — body/everything (by far the most-used). *Google Fonts ✅*
2. **Plus Jakarta Sans Bold** — headings & card titles. *Google Fonts ✅*
3. **StateWide-Bold** — the logo/wordmark only. *Custom .ttf*

*Optional:*
- **Playfair Display** (editorial moments)
- **digital-7** (the timer readout — ship the .ttf if you show workout timers on web)

**Scale:** 12 · 14 · 16 · 18 · 20 · 24 · 32px.

## Shape & Spacing

- **Spacing:** strict 4px base → 4 · 8 · 12 · 16 · 24 · 32. Screen padding is 20px.
- **Radius:** inputs/buttons 8px · cards 12px (most common) · modals 16px · pill CTAs 999px · tags/avatars round.
- **Signature texture:** glassmorphism (`backdrop-filter: blur` over `rgba(255,255,255,0.04)`) for floating layers, plus soft ambient radial glows behind content. Drop shadows are barely used — depth comes from glow + hairline borders.

## The "Aha" for Porting RN → Web

The app has no hover and no focus states (mobile uses haptics and `:active` opacity).
**This is the #1 gap to close for the website:**
- Add `:focus-visible` outlines (keyboard a11y).
- Add hover feedback on CTAs (a subtle brightness/scale lift).
- Use fluid `clamp()` typography.
- Set a desktop max-width container.
- Bump `#808080` to ~`#9A9A9A` for small-text contrast on web.
