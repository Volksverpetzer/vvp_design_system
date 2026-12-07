import type { Decorator, Preview } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { useEffect } from "react";

import volksverpetzerCss from "@volksverpetzer/design-tokens/css/volksverpetzer.css?raw";
import mimikamaCss from "@volksverpetzer/design-tokens/css/mimikama.css?raw";
import elevationCss from "@volksverpetzer/design-tokens/css/elevation.css?raw";
import elevationAccentCss from "@volksverpetzer/design-tokens/css/elevation-accent.css?raw";
import fontFamilyCss from "@volksverpetzer/design-tokens/css/font-family.css?raw";
import fontSizeCss from "@volksverpetzer/design-tokens/css/font-size.css?raw";
import iconSizeCss from "@volksverpetzer/design-tokens/css/icon-size.css?raw";
import radiusCss from "@volksverpetzer/design-tokens/css/radius.css?raw";
import spacingCss from "@volksverpetzer/design-tokens/css/spacing.css?raw";
// The house webfont's @font-face rules, vendored by ui-web, so stories
// render in the brand font rather than whatever system-ui resolves to.
import "@volksverpetzer/ui-web/fonts.css";

const BRAND_CSS: Record<string, string> = {
  volksverpetzer: volksverpetzerCss,
  mimikama: mimikamaCss,
};

// Brand-independent scales; the components reference these with fallbacks,
// so without loading them stories would silently render on the fallbacks.
const SHARED_CSS = [
  spacingCss,
  radiusCss,
  fontFamilyCss,
  fontSizeCss,
  iconSizeCss,
  elevationCss,
  elevationAccentCss,
].join("\n");

const TOKENS_STYLE_ID = "vvp-tokens";

function TokensProvider({
  brand,
  scheme,
  children,
}: {
  brand: string;
  scheme: string;
  children: ReactNode;
}) {
  useEffect(() => {
    let style = document.getElementById(
      TOKENS_STYLE_ID,
    ) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement("style");
      style.id = TOKENS_STYLE_ID;
      document.head.appendChild(style);
    }
    style.textContent = `${BRAND_CSS[brand] ?? BRAND_CSS.volksverpetzer}\n${SHARED_CSS}`;

    document.documentElement.classList.toggle("dark", scheme === "dark");
    document.body.style.background = "var(--vvp-background)";
    document.body.style.color = "var(--vvp-text)";
    document.body.style.fontFamily = "var(--vvp-font-family)";
  }, [brand, scheme]);

  return children;
}

const withTokens: Decorator = (Story, context) => {
  const brand = context.globals.brand ?? "volksverpetzer";
  const scheme = context.globals.scheme ?? "light";

  return (
    <TokensProvider brand={brand} scheme={scheme}>
      <Story />
    </TokensProvider>
  );
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globalTypes: {
    brand: {
      description: "Design token brand",
      toolbar: {
        title: "Brand",
        icon: "paintbrush",
        items: [
          { value: "volksverpetzer", title: "Volksverpetzer" },
          { value: "mimikama", title: "Mimikama" },
        ],
        dynamicTitle: true,
      },
    },
    scheme: {
      description: "Color scheme",
      toolbar: {
        title: "Scheme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    brand: "volksverpetzer",
    scheme: "light",
  },
  decorators: [withTokens],
};

export default preview;
