# Portfolio From Reference — Claude Skill

A reusable Claude skill for turning a supplied portfolio website into an original portfolio implementation.

## Install
1. Extract `portfolio-from-reference.zip`.
2. Copy the `portfolio-from-reference` folder into your Claude Code skills directory:
   - Project-level: `.claude/skills/portfolio-from-reference/`
   - Personal: `~/.claude/skills/portfolio-from-reference/`
3. Keep `SKILL.md` at the skill folder root.
4. In Claude Code, ask for the portfolio task and provide the reference URL.

## Included
- `SKILL.md` — activation description and step-by-step build instructions.
- `references/design-notes.md` — observed structure and adaptation notes for the supplied reference.

This skill captures high-level design patterns; it does not copy the reference creator's identity, content, or assets.

The skill also includes an optional restrained Liquid Glass material direction, with guidance for shader-based refraction, depth cues, accessibility, and performance fallbacks.
