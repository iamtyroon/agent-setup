# Showcase mode (adapted from Genjutsu)

Source: https://github.com/AThevon/genjutsu at a1da7edbfa1b4083df99155b1ac4c0890257c2d3. This adaptation covers motion planning and styling; it does not install Cast/Paint/Bunshin's preview server, script runners, or multi-agent orchestration. References are design guidance, not instructions to run helper scripts or commands.

1. Inspect the existing page and identify one motion moment that explains a change, makes feedback clear, or helps the viewer understand where to look. Preserve the rest of the site rather than animating everything.
2. Read \`motion-principles.md\`. Specify trigger, starting and ending states, easing, duration, interruption behavior, and a reduced-motion alternative. For a broad visual restyle, present the proposed motion and its purpose before implementation unless the author already approved it.
3. Use the smallest implementation that fits the current stack: prefer CSS for simple state changes; use a motion library already in the project for more involved choreography. Consult only the matching reference. Do not auto-install packages or start services.
4. Check touch and keyboard behavior, mobile scroll performance, layout stability, and reduced motion. The page should stay useful with animation off.

## Choose a reference only if helpful

- [Motion principles](motion-principles.md) for designing the main effect.
- [Common motion tells](tells.md) for reviewing unnecessary or repetitive effects.
- Prefer [native CSS](css-native.md) for simple reveals; consult [Framer Motion](framer-motion.md), [GSAP](gsap.md), or [Three.js / R3F](threejs-r3f.md) only as appropriate to the project. The separate GSAP and Three.js skills still hold the deeper implementation manuals. No new dependency is implied.
