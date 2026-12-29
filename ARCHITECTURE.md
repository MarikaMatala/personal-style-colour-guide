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
  click HTML "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/index.html" "Open index.html" _blank
  click CSS "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/style.css" "Open style.css" _blank
  click Main "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/script.js" "Open script.js" _blank
  click Profile "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/profile-expansions.js" "Open profile-expansions.js" _blank
  click FamiliesPage "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/colour-families.html" "Open colour-families.html" _blank
  click Families "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/colour-families.js" "Open colour-families.js" _blank
  click Storage "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/script.js" "Open script.js" _blank
  click Legal "https://github.com/MarikaMatala/personal-style-colour-guide/blob/main/legal.html" "Open legal.html" _blank
  click Tests "https://github.com/MarikaMatala/personal-style-colour-guide/tree/main/tests/" "Open tests/" _blank
  click CI "https://github.com/MarikaMatala/personal-style-colour-guide/tree/main/.github/workflows/" "Open .github/workflows/" _blank
  click Checks "https://github.com/MarikaMatala/personal-style-colour-guide/tree/main/.github/workflows/" "Open .github/workflows/" _blank
```

## Interactive diagram

Select a diagram node to open its corresponding source file, folder or project page in GitHub. Links open in a new tab.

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
