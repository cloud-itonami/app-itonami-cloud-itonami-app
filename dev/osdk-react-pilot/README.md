# Itonami OSDK React pilot

This opt-in preview uses two synthetic reviews for the consultation intake screen. Start it from this directory with Node 24 and pnpm 10.17.1.

```sh
pnpm install --frozen-lockfile
pnpm run dev
pnpm run check && pnpm run build
pnpm run preview
```

The development and build-preview servers bind to loopback. The OSDK client uses an in-memory transport with an allowlist of fixture operations, an empty authorization provider, and a reserved origin. The confirmation step runs the same validated parameters through a local simulation. The fixture list stays fixed and reload clears preview state.

The screen uses the kit's generated `ItonamiReviewItem` and `createReviewItem` contracts. The layered theme adapter follows the design PR, and the confirmation uses a named native dialog, safe initial focus, and native Escape dismissal.

- [Design handoff](https://github.com/cloud-itonami/app-itonami-gamen-sekkei/pull/42)
- [Awai baseline](https://www.figma.com/design/umqCqP5KSjLWh9fhCI1HaN?node-id=216-476)
- [Standalone proposal](https://www.figma.com/design/umqCqP5KSjLWh9fhCI1HaN?node-id=949-2)
- [Browser screenshots and local verification](evidence/README.md)
