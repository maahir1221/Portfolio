---
name: portfolio-from-reference
description: Build or redesign a personal portfolio website using a supplied reference website for visual direction, especially editorial, minimal, interaction-rich UI/UX portfolios. Use when the user asks to create a portfolio, redesign a portfolio, or translate a reference portfolio into an implementation.
---

# Portfolio From Reference

Use this skill to turn a reference portfolio into an original, production-minded portfolio. The reference informs layout, hierarchy, interaction patterns, and visual tone; it is not a source to copy verbatim.

## Core workflow

1. **Inspect before coding**
   - Open the supplied reference URL and inspect the complete page, including navigation, hero, work/projects, about, process, experience, toolkit, and contact sections.
   - Inspect mobile and desktop layouts when browser tooling is available.
   - Note interactions, transitions, sticky elements, keyboard shortcuts, theme/audio controls, and any custom cursor or scroll behavior.
   - If the reference cannot be accessed, ask for screenshots or a screen recording rather than inventing details.

2. **Extract the design system**
   - Record page structure, content hierarchy, grid/container widths, spacing rhythm, typography roles, colors, borders, radii, shadows, and motion.
   - Separate observed facts from assumptions. Do not claim exact font names, colors, or measurements unless they can be inspected.
   - Summarize the findings in a concise `design-notes.md` before implementation when the project is substantial.

3. **Adapt to the user's identity**
   - Ask for missing essentials only: name/role, projects, project links, about copy, skills/tools, experience/education, contact links, and preferred stack.
   - Use the user's real content. Never copy the reference person's biography, project descriptions, contact details, résumé, images, or branding.
   - If content is missing, use clearly marked placeholders and tell the user what to replace.

4. **Plan the page**
   - Define a clear information architecture before writing components.
   - Prioritize the user's work and proof of capability over decorative effects.
   - Use a responsive, mobile-first layout. Make project cards and primary calls to action easy to find.
   - Keep each section purposeful; avoid adding sections merely to imitate the reference.

5. **Implement**
   - Follow the existing repository's framework, package manager, and conventions. Do not replace the stack without a reason.
   - Build reusable components and keep content data separate from presentation where practical.
   - Use semantic HTML, accessible labels, keyboard support, visible focus states, and sufficient contrast.
   - Make navigation, buttons, links, theme controls, audio controls, and interactive demos genuinely work. Do not add decorative controls that do nothing.
   - Respect reduced-motion preferences. Avoid heavy animation that harms performance or readability.
   - Use optimized, appropriately sized images; provide alt text and sensible loading behavior.
   - Ensure external links have meaningful labels and safe target behavior.

6. **Validate**
   - Run the project's available lint, type-check, build, and tests.
   - Preview at narrow mobile, tablet, and desktop widths.
   - Check overflow, broken links, missing assets, console errors, contrast, focus order, and interactive states.
   - Fix issues before calling the work complete. Report anything that could not be tested.

## Design direction derived from the reference

The supplied reference portfolio is an editorial, personality-led designer portfolio with:
- A compact top navigation linking to Work, About, Process, Experience, Toolkit, and Contact.
- A strong name/role-led hero, location and availability context, and direct work/résumé calls to action.
- A concise “at a glance” metrics area.
- A selected-work section centered on a small number of case studies.
- About content that explains the designer's point of view and working strengths.
- A five-step process narrative: identify, plan, ideate, wireframe, and design.
- Experience/education presented as a compact timeline.
- A toolkit section that describes how tools are used, not just a logo wall.
- A direct contact section with social/profile links.
- Small interaction details, including keyboard-oriented navigation, theme/music controls, and an interactive before/after-style exercise.

Treat these as useful patterns, not mandatory requirements. Keep only the parts that support the user's story and goals.

## Visual principles

- Prefer strong typography, generous whitespace, disciplined alignment, and a restrained palette.
- Make the first screen immediately explain who the person is, what they do, and where to see their work.
- Use short, specific copy. Avoid generic claims such as “passionate innovator” unless supported by evidence.
- Present projects as case studies with context, the user's role, constraints, decisions, process, and outcomes.
- Use real outcomes and metrics only when supplied or verifiable. Never fabricate numbers, clients, awards, or impact.
- Use motion as feedback or storytelling, not decoration. Keep transitions subtle and purposeful.
- Maintain consistent spacing, type scale, button styles, and card behavior across sections.
- Avoid common AI-generated visual clichés: excessive gradients, random glass cards, oversized blobs, arbitrary floating badges, repetitive rounded rectangles, and generic stock imagery.

## Interaction guidance

- Anchor links should scroll to the correct section and account for any sticky header.
- Keyboard shortcuts should be discoverable, documented, and must not hijack typing inside inputs or textareas.
- Theme switching should persist only if the project already has an appropriate persistence mechanism; otherwise keep it session-local.
- Audio must be opt-in, visibly controllable, and off by default.
- Interactive comparisons or drag controls need keyboard-accessible alternatives and clear instructions.
- Provide a reduced-motion fallback for scroll effects and transitions.

## Output expectations

When asked to build or redesign:
1. Briefly state the page structure and visual direction you will implement.
2. Inspect the repository and preserve its conventions.
3. Implement the complete page, not just a static mockup, unless the user asks for a mockup.
4. Summarize changed files and key design decisions.
5. Report validation performed and any remaining setup/content tasks.

## Reference and originality

Reference URL used for the initial analysis:
`https://devgajjar-portfolio.vercel.app/#work`

The reference belongs to its creator. Reproduce neither its exact copy nor its proprietary assets. Create an original portfolio that borrows high-level design ideas and adapts them to the user's own content.


## Advanced material direction: restrained Liquid Glass

When the user requests Apple-like Liquid Glass, interpret this as a material and lighting system, not as a blanket blur effect. Combine the reference's editorial layout with a small number of spatial, translucent surfaces.

### Material goals
- Create a convincing sense of thickness, depth, edge highlights, internal reflections, and subtle background distortion.
- Let the underlying content remain legible. Glass is a material accent, not a replacement for page structure.
- Use glass selectively for the navigation, compact utility controls, floating command/search panel, and one or two featured interactive surfaces. Keep long-form content, project descriptions, and most page backgrounds solid and readable.
- Preserve the reference's typography, spacing, hierarchy, and calm editorial composition.

### Technical implementation hierarchy
1. **Do not fake refraction with blur alone.** `backdrop-filter: blur()` can provide translucency but does not create true optical distortion.
2. For a real refractive effect, build a reusable `LiquidGlass` component using a WebGL fragment shader (for example, a lightweight Three.js/WebGL implementation) that samples a captured or rendered background texture and offsets sampling coordinates with a rounded-lens normal/displacement field. Add restrained Fresnel-like edge highlights, thickness/tint, and specular lighting.
3. If WebGL is excessive for the project, use an SVG filter with `feDisplacementMap` over an appropriate background where browser support and compositing permit. Treat it as a fallback approximation, not physically accurate optics.
4. Use CSS for the material shell: translucent tint, fine border, layered shadows, inner highlight, and a subtle specular gradient. CSS blur alone must never be described as true refraction.
5. Keep the effect stable while scrolling. Avoid expensive full-page live captures or continuously updating render loops when the pointer and scene are idle.

### Interaction and visual tuning
- Light direction should feel consistent across the page. Pointer movement may cause a small, damped shift in highlight/refraction, but must not make the surface wobble or distract.
- Give glass surfaces believable thickness through a brighter upper edge, a quieter lower edge, a soft inner shadow, and a restrained ambient shadow beneath the panel.
- Use subtle parallax only when it improves spatial understanding. Avoid excessive glow, rainbow gradients, neon outlines, and exaggerated magnification.
- Use a dark/light-aware tint and ensure text contrast remains accessible.
- Add focus, hover, pressed, and disabled states that remain visually coherent with the material.
- Respect `prefers-reduced-motion`; provide a static material fallback.
- On touch devices, do not depend on hover or pointer tracking. Use a stable, low-cost rendering path.
- Provide a non-WebGL fallback for unsupported devices and handle context loss gracefully.
- Keep the implementation modular and document any shader uniforms, performance trade-offs, and fallback behavior.

### Performance and quality gates
- Prefer one shared renderer or a small number of glass instances rather than one WebGL canvas per card.
- Avoid rendering large transparent full-screen layers unnecessarily.
- Test on mobile and integrated-GPU devices; monitor frame rate, memory, and scroll smoothness.
- Check text contrast over changing backgrounds and verify keyboard navigation.
- In the final report, clearly distinguish true shader-based background refraction from CSS/SVG approximations. Never claim physically accurate refraction if the implementation only blurs or overlays gradients.
