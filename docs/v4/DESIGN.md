---
name: Pranjal Pandey Personal Site
description: Midnight systems-architecture portfolio with precise editorial structure and practical AI positioning.
colors:
  midnight: "#05060f"
  deep-blue: "#080d1a"
  ice: "#d8ecf8"
  mist: "#c7d3ea"
  fog: "#9da7ba"
  violet: "#663af3"
  blueprint: "#b6d9fc"
  glass-edge: "rgba(186,215,247,.12)"
typography:
  display:
    fontFamily: "Syne, sans-serif"
    fontSize: "clamp(32px, 4vw, 48px)"
    fontWeight: 500
    lineHeight: 1.16
  body:
    fontFamily: "IBM Plex Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  sm: "6px"
  md: "12px"
  lg: "16px"
spacing:
  sm: "8px"
  md: "24px"
  lg: "56px"
components:
  primary-link:
    textColor: "{colors.ice}"
    rounded: "{rounded.sm}"
    height: "44px"
  glass-card:
    backgroundColor: "rgba(199,211,234,.045)"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Pranjal Pandey

## Overview

**Creative North Star: "The Midnight Systems Notebook"**

The site presents systems architecture as careful, legible work. Its visual language combines a near-black technical canvas, blueprint grid, cool ice typography, violet signal accents, and restrained glass surfaces. Imagery stays dark and architectural so the work and its constraints remain primary.

The page is an experience surface: scroll reveals the argument, evidence, method, background, story, fit, and contact path. Composition stays spacious, left-aligned, and editorial.

**Key Characteristics:**
- Midnight canvas with cool blueprint atmosphere
- Ice-white display type, IBM Plex body and mono labels
- Violet reserved for active state, signal, and primary action
- Glass surfaces used for functional grouping
- Responsive single-column mobile flow

## Colors

Cool blue neutrals sit against midnight, with one rare violet action color.

### Primary
- **Signal Violet** (`#663af3`): Active timeline state, accent markers, and action emphasis.

### Neutral
- **Midnight** (`#05060f`): Page canvas.
- **Deep Blue** (`#080d1a`): Atmospheric gradient support.
- **Ice** (`#d8ecf8`): Display headings and strongest text.
- **Moon Mist** (`#c7d3ea`): Body copy and secondary labels.
- **Fog** (`#9da7ba`): Supporting copy and metadata.
- **Blueprint** (`#b6d9fc`): Technical markers and focus treatment.
- **Glass Edge** (`rgba(186,215,247,.12)`): Hairline borders and dividers.

### Named Rules
**The Signal Rule.** Violet marks state or action; it does not become general decoration.

## Typography

**Display Font:** Syne (with sans-serif fallback)
**Body Font:** IBM Plex Sans (with sans-serif fallback)
**Label/Mono Font:** IBM Plex Mono

**Character:** Syne gives headings a measured voice. IBM Plex Sans keeps explanations readable; IBM Plex Mono marks navigation, chronology, and technical metadata.

### Hierarchy
- **Display** (500, `clamp(32px, 4vw, 48px)`, `1.16`): Section headings and major claims.
- **Title** (500, `24px`, `1.17`): Work cards, method steps, and story entries.
- **Body** (400, `16px`, `1.5`): Explanatory copy.
- **Label** (400, `12px`, `1.2`): Section markers, metadata, and navigation.

## Layout

- Content max width: `1200px`.
- Desktop uses two-column grids where comparison helps; mobile collapses below `760px`.
- Section padding: `88px 24px`; mobile padding: `64px 20px`.
- Hero uses sticky viewport and scroll-linked media.
- Timeline uses vertical rail and readable entries on mobile.
- Interactive controls maintain `44px` minimum height.

## Elevation & Depth

Depth comes from translucent cool surfaces, inset frost highlights, soft dark shadows, and restrained blur. Open sections remain unboxed; cards and contact links carry surface treatment.

## Shapes

- Cards: `16px` radius.
- Inputs: `6px` radius.
- Action pills: `999px` radius.
- Dividers: 1px translucent blue-white hairlines.
- Focus: 2px blueprint outline with 4px offset.

## Components

- **Navigation:** Fixed header, mono links, conversation action, keyboard skip link.
- **Hero:** Poster fallback plus scroll-linked video, scrim, copy bands, and progress index.
- **Work cards:** Capability statements with architectural image.
- **Decision lens:** Native tab buttons with roving tab index and live tabpanel copy.
- **Story timeline:** Keyboard-selectable entries with explicit pressed state and violet current signal.
- **Contact links:** Full-width rows for email, LinkedIn, and GitHub.

## Do's and Don'ts

### Do
- Keep claims specific and grounded in existing evidence.
- Preserve generous spacing and clear left alignment.
- Use violet sparingly for state and action.
- Keep body copy readable at mobile width.
- Preserve keyboard focus and reduced-motion behavior.

### Don't
- Add invented testimonials, benchmarks, outcomes, or generic AI claims.
- Turn every section into a glass card.
- Add saturated accent colors.
- Use tiny controls or nested interactive controls.