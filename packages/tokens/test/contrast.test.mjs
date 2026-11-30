// Guards the text/link role of `linkText`: it must reach WCAG AA (4.5:1)
// against both surfaces it is rendered on, in every brand and scheme, so a
// later palette change can't regress link contrast silently.
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const BRANDS = ["volksverpetzer", "mimikama"];
const SCHEMES = ["light", "dark"];
const SURFACES = ["background", "surface"];
const WCAG_AA_TEXT = 4.5;

function loadColors(brand) {
  const url = new URL(`../tokens/color/${brand}.json`, import.meta.url);
  return JSON.parse(readFileSync(url, "utf8")).color;
}

function parseHex(hex) {
  let h = hex.replace(/^#/, "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  assert.match(h, /^[0-9a-f]{6}$/i, `unsupported color value: ${hex}`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}

// WCAG 2.x relative luminance.
function relativeLuminance(hex) {
  const [r, g, b] = parseHex(hex).map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort(
    (x, y) => y - x,
  );
  return (hi + 0.05) / (lo + 0.05);
}

test("contrastRatio matches known WCAG reference values", () => {
  assert.equal(contrastRatio("#000", "#FFF"), 21);
  assert.equal(contrastRatio("#777", "#777"), 1);
  assert.equal(contrastRatio("#767676", "#FFF").toFixed(2), "4.54");
});

for (const brand of BRANDS) {
  const colors = loadColors(brand);
  for (const scheme of SCHEMES) {
    for (const surface of SURFACES) {
      const fg = colors[scheme].linkText.$value;
      const bg = colors[scheme][surface].$value;
      const name = `${brand} ${scheme}: linkText ${fg} on ${surface} ${bg} ≥ ${WCAG_AA_TEXT}:1`;
      test(name, () => {
        const ratio = contrastRatio(fg, bg);
        assert.ok(
          ratio >= WCAG_AA_TEXT,
          `${brand} ${scheme} linkText ${fg} on ${surface} ${bg} is ${ratio.toFixed(3)}:1, needs ≥ ${WCAG_AA_TEXT}:1`,
        );
      });
    }
  }
}

// Feedback colors (error, warning, success) are used as text, icons and the
// accent stripe of ui-web's Callout, on both surfaces: same AA text bar as
// linkText, which also covers the 3:1 non-text minimum for the stripe.
const FEEDBACK = ["error", "warning", "success"];

for (const brand of BRANDS) {
  const colors = loadColors(brand);
  for (const scheme of SCHEMES) {
    for (const role of FEEDBACK) {
      for (const surface of SURFACES) {
        const fg = colors[scheme][role].$value;
        const bg = colors[scheme][surface].$value;
        test(`${brand} ${scheme}: ${role} ${fg} on ${surface} ${bg} ≥ ${WCAG_AA_TEXT}:1`, () => {
          const ratio = contrastRatio(fg, bg);
          assert.ok(
            ratio >= WCAG_AA_TEXT,
            `${brand} ${scheme} ${role} ${fg} on ${surface} ${bg} is ${ratio.toFixed(3)}:1, needs ≥ ${WCAG_AA_TEXT}:1`,
          );
        });
      }
    }
  }
}

// `accentText` is the accent color's text/outline role (the way `linkText`
// is primary's): the selected amount pill and active custom-amount input on
// the crowdfunding site. Same AA text bar, on both surfaces. `accent` itself
// stays the fill behind white text (donate button), which is why the two
// split in dark mode.
for (const brand of BRANDS) {
  const colors = loadColors(brand);
  for (const scheme of SCHEMES) {
    for (const surface of SURFACES) {
      const fg = colors[scheme].accentText.$value;
      const bg = colors[scheme][surface].$value;
      test(`${brand} ${scheme}: accentText ${fg} on ${surface} ${bg} ≥ ${WCAG_AA_TEXT}:1`, () => {
        const ratio = contrastRatio(fg, bg);
        assert.ok(
          ratio >= WCAG_AA_TEXT,
          `${brand} ${scheme} accentText ${fg} on ${surface} ${bg} is ${ratio.toFixed(3)}:1, needs ≥ ${WCAG_AA_TEXT}:1`,
        );
      });
    }
  }
}

// `borderAccent` outlines form controls (amount pills, custom-amount input,
// progress track) and must reach the WCAG 1.4.11 non-text minimum against the
// page background. Dark mode only for now: the light values still equal
// `surfaceAccent` (the design's pale border) pending a design decision.
const WCAG_NON_TEXT = 3;
for (const brand of BRANDS) {
  const colors = loadColors(brand);
  const fg = colors.dark.borderAccent.$value;
  const bg = colors.dark.background.$value;
  test(`${brand} dark: borderAccent ${fg} on background ${bg} ≥ ${WCAG_NON_TEXT}:1`, () => {
    const ratio = contrastRatio(fg, bg);
    assert.ok(
      ratio >= WCAG_NON_TEXT,
      `${brand} dark borderAccent ${fg} on background ${bg} is ${ratio.toFixed(3)}:1, needs ≥ ${WCAG_NON_TEXT}:1`,
    );
  });
}

// `borderControl` is the resting outline of form controls (ui-web Input and
// PillGroup), so it must reach the WCAG 1.4.11 non-text minimum against the
// page background in every brand and scheme.
for (const brand of BRANDS) {
  const colors = loadColors(brand);
  for (const scheme of SCHEMES) {
    const fg = colors[scheme].borderControl.$value;
    const bg = colors[scheme].background.$value;
    test(`${brand} ${scheme}: borderControl ${fg} on background ${bg} ≥ ${WCAG_NON_TEXT}:1`, () => {
      const ratio = contrastRatio(fg, bg);
      assert.ok(
        ratio >= WCAG_NON_TEXT,
        `${brand} ${scheme} borderControl ${fg} on background ${bg} is ${ratio.toFixed(3)}:1, needs ≥ ${WCAG_NON_TEXT}:1`,
      );
    });
  }
}

// ui-web's tonal Button puts `text` on the color's pale tint: `surface` for
// primary, `surfaceAccent` for accent. Same AA text bar.
for (const brand of BRANDS) {
  const colors = loadColors(brand);
  for (const scheme of SCHEMES) {
    for (const tint of ["surface", "surfaceAccent"]) {
      const fg = colors[scheme].text.$value;
      const bg = colors[scheme][tint].$value;
      test(`${brand} ${scheme}: text ${fg} on ${tint} ${bg} ≥ ${WCAG_AA_TEXT}:1`, () => {
        const ratio = contrastRatio(fg, bg);
        assert.ok(
          ratio >= WCAG_AA_TEXT,
          `${brand} ${scheme} text ${fg} on ${tint} ${bg} is ${ratio.toFixed(3)}:1, needs ≥ ${WCAG_AA_TEXT}:1`,
        );
      });
    }
  }
}

// ui-web's solid Button: `onPrimary` text on the color at rest and on hover,
// where the color is mixed 85% with black (CSS color-mix in srgb, i.e. a
// straight blend of the gamma-encoded channels).
function mixWithBlack(hex, share) {
  const toHex = (c) =>
    Math.round(c * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${parseHex(hex)
    .map((c) => toHex(c * share))
    .join("")}`;
}

for (const brand of BRANDS) {
  const colors = loadColors(brand);
  for (const scheme of SCHEMES) {
    const on = colors[scheme].onPrimary.$value;
    for (const role of ["primary", "accent"]) {
      const fill = colors[scheme][role].$value;
      for (const [state, bg] of [
        ["rest", fill],
        ["hover", mixWithBlack(fill, 0.85)],
      ]) {
        test(`${brand} ${scheme}: onPrimary ${on} on ${role} (${state}) ${bg} ≥ ${WCAG_AA_TEXT}:1`, () => {
          const ratio = contrastRatio(on, bg);
          assert.ok(
            ratio >= WCAG_AA_TEXT,
            `${brand} ${scheme} onPrimary on ${role} (${state}) ${bg} is ${ratio.toFixed(3)}:1, needs ≥ ${WCAG_AA_TEXT}:1`,
          );
        });
      }
    }
  }
}
