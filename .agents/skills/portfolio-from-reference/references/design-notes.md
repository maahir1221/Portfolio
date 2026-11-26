# Reference analysis: Dev Gajjar portfolio

Reference: https://devgajjar-portfolio.vercel.app/#work

## Observed structure
1. Utility/intro layer with location, entry cue, sound control, and navigation.
2. Navigation: Work, About, Process, Experience, Toolkit, Contact.
3. Hero: name, portrait, availability, location, role, work and résumé actions, short positioning line.
4. At-a-glance metrics: screens, projects, live product, and handoff steps.
5. Selected work: three projects presented as case studies.
6. About: mobile-first design philosophy and short professional bio.
7. Four capability themes: research, structure, interface, handoff.
8. Process: identify, plan, ideate, wireframe, design.
9. Interactive fuzzy-to-usable comparison exercise.
10. Experience and education timeline.
11. Toolkit with explanations of how tools/methods are used.
12. Motto and contact/social links.

## Visual and UX character
- Editorial portfolio rather than a generic agency landing page.
- Clear section numbering and concise headings.
- Strong typographic hierarchy and restrained content density.
- Work is foregrounded; biography and tools support the project story.
- Small interaction affordances: keyboard shortcut hint, command/search overlay, theme and sound controls, and a drag interaction.
- Direct contact and résumé access.

## Implementation notes
The text extraction confirms the information architecture and several interactions, but does not reliably establish exact CSS values, font files, breakpoints, or animation timings. Inspect the live page visually before treating any of those as exact specifications.

## Adaptation checklist
- Replace all identity, project, metric, and contact information with the user's own.
- Keep the case-study count appropriate to the actual portfolio.
- Do not invent project outcomes or user research numbers.
- Make optional interactions accessible and functional.
- Test the design at mobile and desktop widths.


## Optional material layer: Liquid Glass
The portfolio can adopt a restrained Apple-inspired Liquid Glass treatment without changing its editorial information architecture.

Recommended placements:
- Floating/sticky navigation and compact utility controls.
- Command/search overlay.
- A small number of featured interactive surfaces.

Material characteristics to target:
- Background transmission with actual shader-based refraction where feasible.
- Subtle edge Fresnel/highlights, internal shading, thickness cues, and layered depth.
- Controlled tint and readable contrast.
- Pointer-responsive lighting only as a subtle enhancement.

Implementation honesty:
- CSS `backdrop-filter` is blur/translucency, not refraction.
- SVG displacement is an approximation.
- A WebGL shader that samples a background texture and displaces the sampling coordinates is the preferred route for visible refractive distortion.
- Provide reduced-motion, touch, low-performance, and no-WebGL fallbacks.
- Keep most content surfaces solid; the glass effect should feel special rather than ubiquitous.
