import { dark } from "@clerk/themes";

/**
 * Dark theme for Clerk modals (sign-in, sign-up) that matches the app's color palette.
 * Uses Clerk's prebuilt `dark` theme as a base, then overrides variables to match
 * this app's `.dark` palette from `app/globals.css` with the same orange primary color.
 *
 * @see https://clerk.com/docs/guides/customizing-clerk/appearance-prop/themes
 * @see https://clerk.com/docs/guides/customizing-clerk/appearance-prop/variables
 */
export const clerkModalAppearance = {
  theme: dark,
  variables: {
    colorPrimary: "oklch(0.6122 0.1724 250.8208)",
    colorPrimaryForeground: "oklch(0.9850 0.0020 250.8192)",
    colorBackground: "oklch(0.1028 0.0109 250.8192)",
    colorForeground: "oklch(0.9725 0.0047 250.8192)",
    colorCard: "oklch(0.1170 0.0124 250.8192)",
    colorCardForeground: "oklch(0.9725 0.0047 250.8192)",
    colorInput: "oklch(0.1450 0.0141 250.8192)",
    colorInputForeground: "oklch(0.9725 0.0047 250.8192)",
    colorSecondary: "oklch(0.1450 0.0141 250.8192)",
    colorSecondaryForeground: "oklch(0.9725 0.0047 250.8192)",
    colorMuted: "oklch(0.1470 0.0140 250.8192)",
    colorMutedForeground: "oklch(0.7393 0.0089 250.8192)",
    colorAccent: "oklch(0.1594 0.0219 250.8192)",
    colorAccentForeground: "oklch(0.6122 0.1724 250.8208)",
    colorBorder: "oklch(0.2286 0.0199 250.8192)",
    colorRing: "oklch(0.6122 0.1724 250.8208)",
    fontFamily: "var(--font-geist-sans), 'Segoe UI', sans-serif",
    borderRadius: "0.875rem",
    borderRadiusSmall: "0.625rem",
    borderRadiusLarge: "1rem",
  },
  elements: {
    formButtonPrimary: {
      backgroundColor: "oklch(0.6122 0.1724 250.8208)",
      color: "oklch(0.9850 0.0020 250.8192)",
      "&:hover": {
        backgroundColor: "oklch(0.5580 0.1580 250.8208)",
      },
      "&:active": {
        backgroundColor: "oklch(0.5000 0.1420 250.8208)",
      },
    },
    formButtonReset: {
      backgroundColor: "oklch(0.1450 0.0141 250.8192)",
      color: "oklch(0.9725 0.0047 250.8192)",
      borderColor: "oklch(0.2286 0.0199 250.8192)",
      "&:hover": {
        backgroundColor: "oklch(0.1640 0.0154 250.8192)",
      },
    },
    card: {
      backgroundColor: "oklch(0.1170 0.0124 250.8192)",
      borderColor: "oklch(0.2286 0.0199 250.8192)",
    },
    headerTitle: {
      color: "oklch(0.9725 0.0047 250.8192)",
      fontFamily: "var(--font-geist-sans), 'Segoe UI', sans-serif",
    },
    headerSubtitle: {
      color: "oklch(0.7393 0.0089 250.8192)",
    },
    socialButtonsBlockButton: {
      backgroundColor: "oklch(0.1450 0.0141 250.8192)",
      color: "oklch(0.9725 0.0047 250.8192)",
      borderColor: "oklch(0.2286 0.0199 250.8192)",
      "&:hover": {
        backgroundColor: "oklch(0.1640 0.0154 250.8192)",
      },
    },
    formFieldInput: {
      backgroundColor: "oklch(0.1450 0.0141 250.8192)",
      color: "oklch(0.9725 0.0047 250.8192)",
      borderColor: "oklch(0.2286 0.0199 250.8192)",
      "&:focus": {
        borderColor: "oklch(0.6122 0.1724 250.8208)",
        boxShadow: "0 0 0 1px oklch(0.6122 0.1724 250.8208)",
      },
    },
    footerActionLink: {
      color: "oklch(0.6122 0.1724 250.8208)",
      "&:hover": {
        color: "oklch(0.5580 0.1580 250.8208)",
      },
    },
  },
} as const;