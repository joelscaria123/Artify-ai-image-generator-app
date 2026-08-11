import { dark } from "@clerk/themes";

/**
 * Dark + brand colors for `<PricingTable />` and billing checkout.
 * Uses Clerk’s prebuilt `dark` theme, then overrides variables to match
 * this app’s `.dark` palette (see `app/globals.css`) and orange primary.
 *
 * @see https://clerk.com/docs/guides/customizing-clerk/appearance-prop/themes
 * @see https://clerk.com/docs/guides/customizing-clerk/appearance-prop/variables
 */
export const clerkPricingAppearance = {
  theme: dark,
  variables: {
    colorPrimary: "oklch(0.6122 0.1724 250.8208)",
    colorPrimaryForeground: "oklch(0.9850 0.0020 250.8192)",
    colorBackground: "oklch(0.1028 0.0109 250.8192)",
    colorForeground: "oklch(0.9725 0.0047 250.8192)",
    colorInput: "oklch(0.1450 0.0141 250.8192)",
    colorInputForeground: "oklch(0.9725 0.0047 250.8192)",
    colorNeutral: "oklch(0.7393 0.0089 250.8192)",
  },
} as const;