# Personal Style & Colour Guide

**A bilingual demo for personal colour exploration and style inspiration.**

- **Live demo:** [Open the guide](https://marikamatala.github.io/personal-style-colour-guide/)
- **Portfolio:** [View the project](https://marikamatala.github.io/tyonaytteet.html#personal-style-colour-guide)

> **Status:** Early browser prototype. The current experience is a manual, user-guided colour exploration demo—not an automated or image-based colour analysis service.

## About the project

Personal Style & Colour Guide helps users explore colour characteristics and find inspiration for clothing, makeup, hair and accessories. Users select options describing their own features and receive indicative suggestions. The aim is to offer ideas and information, not strict rules.

The project is also a practical work sample for frontend development, UI/UX, accessibility, bilingual content and iterative testing.

## Current implementation

- Finnish and English interface content.
- Browser-based interactive palette prototype.
- HTML, CSS and JavaScript implementation.
- Responsive layout and accessibility improvements under development.
- Palette selections use the browser's local storage. Do not enter sensitive information.

Several advanced analysis and styling ideas remain planned; see [Issues](https://github.com/MarikaMatala/personal-style-colour-guide/issues).

## My role

I defined the concept and user-facing goals, planned the information structure, designed the interface in Figma, implemented the first browser prototype, prepared bilingual content and work on responsive presentation, accessibility, palette interactions and testing.

## Technology

HTML · CSS · JavaScript · Figma · GitHub Pages · GitHub Actions

## Automated checks

[![Website quality checks](https://github.com/MarikaMatala/personal-style-colour-guide/actions/workflows/quality-checks.yml/badge.svg)](https://github.com/MarikaMatala/personal-style-colour-guide/actions/workflows/quality-checks.yml)

The workflow checks HTML, JavaScript syntax, browser interactions and local links. Playwright tests selected flows in Chromium, and axe-core checks selected accessibility rules. Automated scans are not a complete accessibility audit.

## Design principles

- Treat colour suggestions as inspiration, not definitive analysis.
- Avoid presenting one feature, such as vein colour, as a reliable standalone indicator.
- Let users skip questions and choose options that do not fit predefined categories.
- Do not treat colour as the only way to communicate information.
- Consider different skin tones, features and individual preferences respectfully.

## Privacy and security

See [SECURITY.md](SECURITY.md) for the demo's data-handling boundaries and responsible vulnerability reporting. The prototype is not a professional colour-analysis service.
