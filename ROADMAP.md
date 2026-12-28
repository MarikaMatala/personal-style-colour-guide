# Personal Style & Colour Guide — Roadmap

**Last reviewed:** 2026-12-28  
**Current state:** Early bilingual browser prototype for manual, user-guided colour exploration.

## Product goal

Offer a visual and approachable way to explore colour preferences and style inspiration. The project is also a practical demonstration of frontend implementation, interaction design, bilingual content and accessibility considerations.

## Current implementation

| Area | Current state | Why it matters |
|---|---|---|
| Interface | Finnish and English browser interface | Demonstrates bilingual content and makes the experience accessible to more visitors. |
| Interaction | User-guided prompts and palette exploration | Keeps the user in control rather than presenting a result as an objective diagnosis. |
| Visual design | Interface concept and information structure designed in Figma, with a browser prototype implemented in HTML, CSS and JavaScript | Connects design decisions to a working interactive example. |
| Persistence | Palette selections use browser local storage | Allows the demo to retain selected state without requiring an account. |
| Quality | Automated checks include selected HTML, JavaScript, browser interaction and accessibility rules | Supports repeatable checks but does not replace manual accessibility testing. |

## Milestones and decisions

| Review date | Milestone or decision | Why / outcome |
|---|---|---|
| 2026-12-28 | Reviewed the current prototype and clarified its manual, user-guided scope | Avoids suggesting that the tool performs automated or image-based colour analysis. |
| 2026-12-28 | Documented local-storage and privacy boundaries in the project overview | Helps users understand how their selections are handled. |
| 2026-12-28 | Added a public roadmap distinguishing implemented interactions from possible enhancements | Gives visitors a transparent view of the prototype's maturity. |

Dates record the documentation review, not the original implementation date of each feature.

## Potential future directions

- **Bilingual parity:** review every prompt, result and validation message in Finnish and English.
- **Interaction quality:** test palette selection, reset, persistence and empty states across browsers.
- **Accessibility:** check keyboard access, visible focus, contrast and ways to communicate information beyond colour alone.
- **Content quality:** explain colour terminology consistently and present suggestions as flexible inspiration rather than fixed rules.
- **Responsive design:** test long labels and layouts on mobile, tablet and desktop widths.
- **User control:** ensure users can skip questions and are not forced into categories that do not fit them.

## Scope and limitations

This is a manual, user-guided colour exploration demo. It is not an automated colour-analysis service, image-analysis tool, medical assessment or objective classification system. Future enhancements should preserve user choice, clear explanations and privacy-conscious local behaviour.
