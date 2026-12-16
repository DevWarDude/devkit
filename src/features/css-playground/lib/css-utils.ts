export type CssSettings = {
  backgroundMode: "solid" | "gradient";
  backgroundColor: string;
  gradientColor: string;
  gradientAngle: number;

  textColor: string;

  borderRadius: number;
  borderWidth: number;
  borderColor: string;

  padding: number;

  shadowEnabled: boolean;
  shadowX: number;
  shadowY: number;
  shadowBlur: number;
  shadowSpread: number;
  shadowOpacity: number;
};

export const DEFAULT_CSS_SETTINGS: CssSettings = {
  backgroundMode: "gradient",
  backgroundColor: "#6d28d9",
  gradientColor: "#312e81",
  gradientAngle: 135,

  textColor: "#ffffff",

  borderRadius: 16,
  borderWidth: 1,
  borderColor: "#8b5cf6",

  padding: 32,

  shadowEnabled: true,
  shadowX: 0,
  shadowY: 12,
  shadowBlur: 32,
  shadowSpread: 0,
  shadowOpacity: 25,
};

export function generateCssProperties(settings: CssSettings) {
  const background =
    settings.backgroundMode === "gradient"
      ? `linear-gradient(${settings.gradientAngle}deg, ${settings.backgroundColor}, ${settings.gradientColor})`
      : settings.backgroundColor;

  const boxShadow = settings.shadowEnabled
    ? `${settings.shadowX}px ${settings.shadowY}px ${settings.shadowBlur}px ${settings.shadowSpread}px rgba(0, 0, 0, ${settings.shadowOpacity / 100})`
    : "none";

  return {
    background,
    color: settings.textColor,
    borderRadius: `${settings.borderRadius}px`,
    border: `${settings.borderWidth}px solid ${settings.borderColor}`,
    padding: `${settings.padding}px`,
    boxShadow,
  };
}

export function generateCssCode(settings: CssSettings): string {
  const properties = generateCssProperties(settings);

  return [
    ".preview-card {",
    `  background: ${properties.background};`,
    `  color: ${properties.color};`,
    `  border-radius: ${properties.borderRadius};`,
    `  border: ${properties.border};`,
    `  padding: ${properties.padding};`,
    `  box-shadow: ${properties.boxShadow};`,
    "}",
  ].join("\n");
}
