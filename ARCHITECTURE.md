# Architecture overview

Personal Style & Colour Guide is a static, bilingual browser prototype. User selections are handled client-side; palette preferences may be stored in browser local storage.

```mermaid
flowchart TD
  Visitor["Visitor"] --> HTML["index.html"]
  HTML --> CSS["style.css"]
  HTML --> Main["script.js<br/>interactive guide"]
  Main --> Profile["profile-expansions.js<br/>profile-related options"]
  Main --> FamiliesPage["colour-families.html"]
  FamiliesPage --> Families["colour-families.js"]
  Main --> Storage["Browser local storage"]
  Legal["legal.html"] --> HTML
  Tests["Automated tests"] --> CI["GitHub Actions"]
  CI --> Checks["HTML / JS / browser / accessibility checks"]
```

## Component map

| Area | Responsibility |
|---|---|
| `index.html` | Main bilingual experience |
| `script.js` | Main interaction flow and user selections |
| `profile-expansions.js` | Additional profile and option content |
| `colour-families.html` and `colour-families.js` | Colour-family exploration |
| `style.css` | Layout, responsive styling and visual presentation |
| `legal.html` | Legal and project information |
| `tests/` | Automated checks for selected behaviours |

## Data flow and boundaries

1. The visitor opens the static site and chooses a language.
2. The browser runs the interactive questionnaire and palette exploration.
3. Selected preferences can be stored in local storage on the visitor's device.
4. The guide presents indicative colour and style inspiration.

There is no account system, server-side profile database or automated image analysis. Suggestions are exploratory, not definitive assessments. Users should avoid entering sensitive information.

## Verification note

Automated accessibility scans cover selected rules only and are not a complete accessibility audit.
