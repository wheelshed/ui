---
name: wheelshed-ui
description: Use @wheelshed/ui (industrial Swiss drafting React components built on @base-ui/react) cleanly without Radix asChild mismatches.
---

# Wheel Shed UI Usage Guide

## Imports & Styling
```tsx
import "@wheelshed/ui/styles.css";
import { Button } from "@wheelshed/ui/button";
import { Dialog, DialogPopup, DialogTrigger, DialogTitle } from "@wheelshed/ui/dialog";
```

## Base UI Composition (Use `render`, Never `asChild`)
```tsx
<Dialog>
  <DialogTrigger render={<Button variant="default" dot="active" />}>
    Inspect Spec
  </DialogTrigger>
  <DialogPopup>
    <DialogTitle>Tolerance Calibration</DialogTitle>
  </DialogPopup>
</Dialog>
```

## Design Discipline
- Preserve 1px hairline borders, 2px/4px tight architectural radii, and `tabular-nums` on numeric readouts.
- Keep hardware toggles (`Toggle`, `Button` with `dot`) consistent in height (28px desktop / 26px mobile) and border color; express active state via the 5px Signal Orange status dot.
- Available subpaths (43): `accordion`, `alert-dialog`, `autocomplete`, `avatar`, `button`, `checkbox-group`, `checkbox`, `collapsible`, `combobox`, `context-menu`, `dialog`, `drafting-canvas`, `ruler-frame`, `status-dot`, `drawer`, `field`, `fieldset`, `form`, `input`, `listbox`, `menu`, `menubar`, `meter`, `navigation-menu`, `number-field`, `otp-field`, `password-field`, `popover`, `preview-card`, `progress`, `radio-group`, `radio`, `scroll-area`, `select`, `separator`, `slider`, `switch`, `tabs`, `toast`, `toggle-group`, `toggle`, `toolbar`, `tooltip`.
