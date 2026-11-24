# Overview second-half refresh

## Intent

Carry the Overview's strong hero and SystemMap into a more purposeful second half. The lower page should add evidence about Divyanshu's work, explain a few engineering principles through concrete examples, and end with a brief personal note.

## Goals

- Keep the existing hero and SystemMap intact.
- Replace the second list of project summaries with concise proof of engineering impact: the Mphasis performance improvements and the scale of the EPC dissertation.
- Present three engineering principles tied to existing project evidence: grounding answers in sources, constraining agent actions, and measuring system changes.
- Reduce the visual weight of personal details and use them as a short closing note.
- Preserve links to project case studies and keep the existing copy grounded in portfolio data.
- Maintain the current dark workspace style and responsive behavior.

## Non-goals

- No redesign of the hero, SystemMap, Projects, Experience, or Education sections.
- No new project claims, metrics, dependencies, or autoplay behavior.

## Approaches

- Keep both project grids and restyle them: quick, but leaves the repeated summaries that make the second half feel weaker.
- Add project thumbnails to the repeated summaries: more visual variety, but overlaps with the existing SystemMap and requires project imagery.
- Replace the repeated summary grid with an evidence strip and three principle cards, then close with a compact personal note: selected because it adds new proof and narrative without duplicating the project showcase.

## Design

After the unchanged hero and SystemMap, retain the background journey facts but make them a compact transition. Follow with a proof section using verified outcomes: 40% lower API response time, 35% lower database load, and 1.8M+ EPC records analysed. Link each proof item to Experience, Education, or the relevant project where possible. Replace the five-card project summary grid with three concise engineering principles backed by DocChat, SuperOps, and PromptOps evidence. Move “Away from the keyboard” to a smaller final note so it adds personality without competing with the work. Reuse the current portfolio data where practical and avoid adding new claims.

## Constraints

- Keep the current React and CSS architecture and add no dependency.
- Ensure the proof items remain understandable on narrow screens and do not rely on hover.
- Preserve keyboard-accessible links and visible focus styles.
