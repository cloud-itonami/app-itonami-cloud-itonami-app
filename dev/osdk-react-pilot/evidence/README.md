# Kanji #530 preview evidence

Captured on 21mbp with Chrome 158 at 1120 × 730 and 320 × 568. The captures show the standalone preview on synthetic data. The product [Awai baseline](https://www.figma.com/design/umqCqP5KSjLWh9fhCI1HaN?node-id=216-476) has no preview entry. Compared with the [proposal](https://www.figma.com/design/umqCqP5KSjLWh9fhCI1HaN?node-id=949-28), the browser preserves the review table, adjacent form, and centered confirmation. It uses smaller fluid content margins at narrow widths, adds an explicit summary length hint, and uses a lighter dark-mode action color for foreground contrast.

![Light preview showing two synthetic review rows, a labeled summary field and the preflight button.](pilot-light.png)

![Submitting an empty summary focuses a visible error above the field and keeps the preflight button available.](pilot-error.png)

![Dark confirmation identifies the intake screen, proposed summary, and simulation-only effect. The Cancel button has the visible keyboard focus ring.](pilot-confirm-dark.png)

![At 320 pixels wide with forced colors, the confirmation and both actions fit within the viewport. The system focus ring surrounds Cancel.](pilot-confirm-320.png)

![At 320 pixels with text enlarged to 200%, the long review details scroll independently while Cancel and Run simulation stay visible.](pilot-confirm-200.png)

## Local checks

- `pnpm run check && pnpm run build` passed with Node 24.20.0 and pnpm 10.17.1. Vite 6.4.1 transformed 4,769 modules and emitted the preview in 3.38 seconds. The main JS chunk was 1,151.66 kB minified and 351.53 kB gzip. Vite reported dependency directive and bundle-size warnings.
- Chrome verified keyboard skip navigation, safe initial focus, focus restoration after Escape, explicit Cancel, empty validation, Enter and IME nonexecution, revalidation after editing, identical validation and execution parameters, one execution under double activation, and zero outbound page requests. A second check covered 200% text with a long summary, 48px touch targets, and refusal when the simulated actor differed from the validated actor.
- axe-core 4.11.0 reported zero violations on the light and dark review pages, the light and dark confirmation, and the 320px forced-colors confirmation. The browser emulated forced colors. Physical device and assistive-technology acceptance remain pending.
