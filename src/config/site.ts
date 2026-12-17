export const siteConfig = {
  name: "DevKit",

  title: "DevKit — Your Developer Workspace",

  description:
    "A free, privacy-focused collection of developer tools. Format JSON, decode JWTs, generate UUIDs, compare text and more directly in your browser.",
};

const configuredUrl = process.env.SITE_URL?.trim();

export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;
