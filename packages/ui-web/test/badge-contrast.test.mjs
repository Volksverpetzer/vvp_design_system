// Guards the Badge text contrast: every color's text must reach WCAG AA
// (4.5:1) on its own tinted background, in both brands and both schemes.
// It reads the rules from src/Badge.css and resolves the --vvp-* variables
// from the design-tokens JSON, so a changed tint percentage or text token in
// the CSS, or a changed palette value, is checked as it actually renders.
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const BRANDS = ["volksverpetzer", "mimikama"];
const COLORS = ["primary", "accent", "neutral", "error", "pruefpunkt"];
const WCAG_AA_TEXT = 4.5;

const css = readFileSync(new URL("../src/Badge.css", import.meta.url), "utf8")
  // Drop comments so prose about old values can't be parsed as rules.
  .replace(/\/\*[\s\S]*?\*\//g, "");

function loadTokens(brand) {
  const url = new URL(
    `../../tokens/tokens/color/${brand}.json`,
    import.meta.url,
  );
  return JSON.parse(readFileSync(url, "utf8")).color;
}

// The declarations of the rule whose selector is exactly `selector`.
function declarations(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(
    new RegExp(`(?:^|\\})\\s*${escaped}\\s*\\{([^}]*)\\}`),
  );
  if (!match) return {};
  return Object.fromEntries(
    match[1]
      .split(";")
      .map((d) => d.split(/:(.*)/s).map((s) => s.trim()))
      .filter(([prop, value]) => prop && value),
  );
}

// --vvp-link-text -> linkText
function tokenName(cssVar) {
  return cssVar
    .replace(/^--vvp-/, "")
    .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function parseHex(hex) {
  let h = hex.replace(/^#/, "");
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  assert.match(h, /^[0-9a-f]{6}$/i, `unsupported color value: ${hex}`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}

const NAMED = { white: "#ffffff", black: "#000000" };

// Resolves a CSS color value (hex, white/black, var(--vvp-x, fallback) or
// color-mix(in srgb, A p%, B)) to [r, g, b] in 0–255.
function resolve(value, palette) {
  value = value.trim();
  const mix = value.match(
    /^color-mix\(\s*in srgb\s*,\s*(.+?)\s+(\d+(?:\.\d+)?)%\s*,\s*(.+)\)$/,
  );
  if (mix) {
    const p = Number(mix[2]) / 100;
    const a = resolve(mix[1], palette);
    const b = resolve(mix[3], palette);
    return a.map((x, i) => x * p + b[i] * (1 - p));
  }
  const v = value.match(/^var\(\s*(--vvp-[a-z0-9-]+)\s*(?:,[^)]*)?\)$/);
  if (v) {
    const token = palette[tokenName(v[1])];
    assert.ok(token, `${v[1]} is not a color token`);
    return parseHex(token.$value);
  }
  if (NAMED[value]) return parseHex(NAMED[value]);
  return parseHex(value);
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const hex = (rgb) =>
  "#" + rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");

test("contrastRatio matches known WCAG reference values", () => {
  assert.equal(contrastRatio([0, 0, 0], [255, 255, 255]), 21);
  assert.equal(
    contrastRatio(parseHex("#767676"), [255, 255, 255]).toFixed(2),
    "4.54",
  );
});

for (const brand of BRANDS) {
  const tokens = loadTokens(brand);
  for (const scheme of ["light", "dark"]) {
    for (const color of COLORS) {
      const light = declarations(`.vvp-ui-badge--${color}`);
      // Dark-mode rules override only what they set; the rest cascades.
      const rule =
        scheme === "dark"
          ? { ...light, ...declarations(`.dark .vvp-ui-badge--${color}`) }
          : light;
      test(`${brand} ${scheme}: ${color} badge text ≥ ${WCAG_AA_TEXT}:1`, () => {
        assert.ok(
          rule.background && rule.color,
          `no rule for .vvp-ui-badge--${color}`,
        );
        const fg = resolve(rule.color, tokens[scheme]);
        const bg = resolve(rule.background, tokens[scheme]);
        const ratio = contrastRatio(fg, bg);
        assert.ok(
          ratio >= WCAG_AA_TEXT,
          `${brand} ${scheme} ${color} badge: ${hex(fg)} on ${hex(bg)} is ${ratio.toFixed(2)}:1, needs ≥ ${WCAG_AA_TEXT}:1`,
        );
      });
    }
  }
}
