# Personal Style & Colour Guide

**A bilingual demo for personal colour exploration and style inspiration.**

<p>
  <a href="https://marikamatala.github.io/personal-style-colour-guide/"><img src="https://img.shields.io/badge/Live%20Demo-Open%20the%20guide-8E3F27?style=for-the-badge&logo=firefoxbrowser&logoColor=white" alt="Open live demo"></a>
  <a href="https://github.com/MarikaMatala/personal-style-colour-guide/issues"><img src="https://img.shields.io/badge/Development-GitHub%20Issues-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub issues"></a>
</p>

> **Status:** Early browser prototype. This is a manual, user-guided colour exploration demo—not an automated or image-based colour analysis service.


## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for a Mermaid architecture diagram, component map and data-flow notes.

## About

The guide helps users explore colour characteristics and find inspiration for clothing, makeup, hair and accessories. It is also a practical work sample for frontend development, UI/UX, accessibility, bilingual content and iterative testing.

## Try the demo

1. Open the [live guide](https://marikamatala.github.io/personal-style-colour-guide/).
2. Choose Finnish or English.
3. Follow the prompts and select the options that best describe your preferences and features.
4. Explore the indicative palette and style suggestions.

No account or installation is required. Palette selections use the browser's local storage. Suggestions are for inspiration, not definitive analysis; do not enter sensitive information.

## Current implementation

- Finnish and English interface content.
- Browser-based interactive palette prototype.
- HTML, CSS and JavaScript.
- Responsive layout and accessibility improvements under development.

## My role and technology

I defined the concept and user-facing goals, planned the information structure, designed the interface in Figma, implemented the first browser prototype and prepared bilingual content.

**Technology:** HTML, CSS, JavaScript, Figma, GitHub Pages, GitHub Actions, Playwright and axe-core.

## Quality and design principles

Automated checks cover HTML, JavaScript syntax, browser interactions and local links. Playwright tests selected flows in Chromium, and axe-core checks selected accessibility rules. Automated scans are not a complete accessibility audit.

Colour suggestions are presented as flexible inspiration. Users can skip questions and choose options that do not fit predefined categories; colour is not treated as the only way to communicate information.

See the [project roadmap](ROADMAP.md) for implemented milestones, design rationale and potential improvements, and the [changelog](CHANGELOG.md) for recorded changes. See [SECURITY.md](SECURITY.md) for data-handling boundaries and responsible vulnerability reporting.
