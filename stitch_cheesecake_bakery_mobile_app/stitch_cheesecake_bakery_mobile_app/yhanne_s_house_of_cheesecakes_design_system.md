---
name: "Yhanne's House of Cheesecakes Design System"
description: "Warm, appetizing iOS-first bakery design system for Yhanne's House of Cheesecakes in Clayton, NJ, featuring bronze gold, creamy ivory, deep chocolate brown, raspberry pink, and soft green in both light and deep navy-brown dark modes."
---

## Overview

Yhanne's House of Cheesecakes is a single-location family bakery in Clayton, New Jersey crafting 50+ cheesecake flavors from scratch for same-day pickup only. The interface feels warm, welcoming, and unmistakably appetizing—combining generous, soft-rounded cards (20–24px), mouth-watering food photography, pill-shaped category chips, circular icon buttons, and a floating-style bottom tab bar.

The visual language balances **Tactile Warmth** in light mode (creamy ivory surfaces with deep chocolate brown typography and bronze gold accents) with **Evening Bakery** in dark mode (deep navy-brown surfaces with luminous bronze gold accents). Every interaction is tuned for quick mobile discovery, clear same-day availability, and effortless one-handed ordering on a 390x844 iOS frame.

## Colors

The palette pairs **Bronze Gold** (`#AB8C52`) as the signature brand accent with **Creamy Ivory** (`#FBF6EC`) surfaces and **Deep Chocolate Brown** (`#3B2A20`) ink in light mode. **Raspberry Pink** (`#E0457B`) highlights sale prices and favorite hearts, while **Soft Green** (`#4CAF7A`) communicates live "Open now" and "Available" status. Dark mode uses deep navy-brown surfaces (`#181724`, `#222030`, `#2B283B`) so photography and gold accents glow without harsh pure-black contrast.

- **Brand & Status:** `bronze-gold`, `creamy-ivory`, `chocolate-brown`, `raspberry-pink`, and `soft-green` preserve the bakery's exact brand hexes.
- **Mode-Specific Surfaces & Ink:** `light` and `dark` groups adapt backgrounds, cards, text, and accessible button pairs for both themes.

```yaml
colors:
  bronze-gold: "#AB8C52"
  creamy-ivory: "#FBF6EC"
  chocolate-brown: "#3B2A20"
  raspberry-pink: "#E0457B"
  soft-green: "#4CAF7A"
  light:
    primary: "#755A25"
    on-primary: "#FFFFFF"
    primary-container: "#F5E9D3"
    on-primary-container: "#3B2A20"
    secondary: "#615E57"
    on-secondary: "#FFFFFF"
    secondary-container: "#EFE7D8"
    on-secondary-container: "#3B2A20"
    tertiary: "#B31F5A"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFECEF"
    on-tertiary-container: "#66002D"
    success: "#23784A"
    on-success: "#FFFFFF"
    success-container: "#E3F6EB"
    on-success-container: "#14492C"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF6EC"
    on-background: "#3B2A20"
    surface: "#FBF6EC"
    surface-dim: "#EFE7D8"
    surface-bright: "#FFFDF9"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F1E3"
    surface-container: "#F3E9D8"
    surface-container-high: "#EDE1CC"
    surface-container-highest: "#E5D7BE"
    on-surface: "#3B2A20"
    on-surface-variant: "#6B574B"
    outline: "#8C7768"
    outline-variant: "#E4D8C5"
  dark:
    primary: "#E5C282"
    on-primary: "#2C1E05"
    primary-container: "#47371D"
    on-primary-container: "#FFDEA5"
    secondary: "#CAC6BD"
    on-secondary: "#24222E"
    secondary-container: "#312E42"
    on-secondary-container: "#E8E2D6"
    tertiary: "#FF85A7"
    on-tertiary: "#590027"
    tertiary-container: "#5A1935"
    on-tertiary-container: "#FFD9E0"
    success: "#6AD199"
    on-success: "#0D3820"
    success-container: "#1C4430"
    on-success-container: "#C8F3DA"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#161522"
    on-background: "#F7EFE6"
    surface: "#161522"
    surface-dim: "#12111C"
    surface-bright: "#2E2B40"
    surface-container-lowest: "#1C1A2A"
    surface-container-low: "#211F31"
    surface-container: "#272438"
    surface-container-high: "#302D44"
    surface-container-highest: "#3A3752"
    on-surface: "#F7EFE6"
    on-surface-variant: "#C7BEB4"
    outline: "#938B83"
    outline-variant: "#38344E"
```

## Typography

**Nunito** is used across both headline and body roles for its soft, rounded terminals and warm, approachable personality that matches fresh-baked pastries. **Spline Sans Mono** handles tabular order numbers, pickup codes, and timestamps.

```yaml
typography:
  display-lg:
    fontFamily: "Nunito"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 24px
    fontWeight: 800
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Nunito"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.4px
```

## Layout & Spacing

Designed for a **390x844 iOS mobile canvas** using a fluid single-column vertical flow with horizontal carousels for featured flavors and category chips. Page horizontal margins stay at `20px` (`page-margin`), section gaps at `24px` (`gutter-lg`), and card internal padding at `16px` (`gutter-md`). All interactive controls enforce a minimum `44px` tap target height.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  page-margin: 20px
  section: 28px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** paired with **soft, diffused ambient shadows** in light mode (`0 8px 24px -6px rgba(59, 42, 32, 0.08)`). Cards sit on `surface-container-lowest` (`#FFFFFF` in light mode, `#1C1A2A` in dark mode) above the `surface` canvas, while the floating bottom tab bar uses a gentle upward shadow and rounded pill geometry. Avoid heavy dark borders; use subtle `outline-variant` hairlines only where needed for separation.

## Shapes

Generous rounded corners define the bakery's friendly, approachable feel: cards use `20px`–`24px` (`xl` and `2xl`), buttons, category chips, status badges, and the `"All"` links use full pill radii (`9999px`), and product thumbnails inside padded cards step down to `16px` (`lg`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel soft and responsive—button taps and favorite heart toggles respond in `120ms`, while sheets and modals enter with a smooth decelerating curve in `240ms`. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, proud, neighborhood-personal ("Hi, Sarah", "Baked fresh from scratch today", "The Taste of Love in Every Bite."). Never robotic or overly corporate.
- **Capitalisation:** Sentence case for headings, labels, and buttons (`Add to cart`, `Same-day pickup only`).
- **Terminology:** Always say **pickup** (never delivery), **flavor** (not SKU), and **Same-day pickup only** on ordering banners.
- **Numbers & prices:** Format currency as `$8.24` with `tabular-nums`, and store hours concisely (`Open now · Closes 5:00 PM`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
