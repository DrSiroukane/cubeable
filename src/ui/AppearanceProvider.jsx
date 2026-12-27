import { useEffect, useSyncExternalStore } from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";
import {
  TEXT_SIZES,
  getAppearance,
  getShownTheme,
  subscribeToAppearance,
} from "./appearance";

const PALETTES = {
  dark: {
    mode: "dark",
    background: { default: "#0b0e14", paper: "#131822" },
    text: { primary: "#f3f6fb", secondary: "#9aa7bd" },
    primary: { main: "#60a5fa", dark: "#3b82f6", contrastText: "#061121" },
    success: { main: "#34d399", light: "#34d399", dark: "#10b981" },
    error: { main: "#fb7185", light: "#fda4af", dark: "#e11d48" },
    divider: "rgba(255, 255, 255, 0.09)",
  },
  light: {
    mode: "light",
    background: { default: "#f4f6fa", paper: "#ffffff" },
    text: { primary: "#0f172a", secondary: "#526075" },
    primary: { main: "#1d4ed8", dark: "#1e40af", contrastText: "#ffffff" },
    // High contrast on a light background.
    success: { main: "#0d7a42", light: "#0d7a42", dark: "#0a6b39" },
    error: { main: "#c62828", light: "#ef4444", dark: "#a31f1f" },
    divider: "rgba(15, 23, 42, 0.09)",
  },
};

const makeTheme = (palette) => {
  const isDark = palette.mode === "dark";
  return createTheme({
    palette,
    shape: { borderRadius: 12 },
    typography: {
      // Roboto has no Arabic letters. The next one has them: src/ui/arabicFont.css
      fontFamily:
        "Roboto, 'Noto Naskh Arabic Variable', 'Segoe UI', Helvetica, Arial, sans-serif",
      h5: { fontWeight: 700, letterSpacing: "-0.015em" },
      h6: { fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.3 },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 600 },
      overline: {
        fontWeight: 700,
        letterSpacing: "0.08em",
        color: palette.text.secondary,
      },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
          },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: "var(--radius-lg)",
            backgroundColor: "var(--surface)",
            backgroundImage: "none",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow-card)",
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            padding: "1.25rem",
            "&:last-child": { paddingBottom: "1.25rem" },
          },
        },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        variants: [
          {
            props: { variant: "contained", color: "primary" },
            style: {
              "--variant-containedBg": "var(--accent-strong)",
              "--variant-containedColor": "#ffffff",
              "@media (hover: hover)": {
                "&:hover": {
                  "--variant-containedBg": isDark ? "#3b82f6" : "#1e40af",
                },
              },
            },
          },
        ],
        styleOverrides: {
          root: {
            borderRadius: "var(--radius-md)",
            transition:
              "background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast), transform var(--transition-fast)",
            "&:focus-visible": {
              outline: "2px solid var(--accent)",
              outlineOffset: 2,
            },
          },
          outlined: {
            borderColor: "var(--border-strong)",
            "&:hover": {
              borderColor: "var(--accent-border)",
              backgroundColor: "var(--accent-soft)",
            },
          },
          sizeLarge: {
            fontSize: "0.975rem",
            paddingInline: "1.25rem",
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            transition:
              "background-color var(--transition-fast), color var(--transition-fast)",
            "&:hover": {
              backgroundColor: "var(--soft)",
            },
            "&:focus-visible": {
              outline: "2px solid var(--accent)",
              outlineOffset: 2,
            },
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            height: 7,
            borderRadius: 999,
            backgroundColor: "var(--soft)",
          },
          bar: {
            borderRadius: 999,
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            backgroundColor: "transparent",
            backgroundImage: "none",
            "&::before": {
              backgroundColor: "var(--border)",
            },
          },
        },
      },
      MuiAccordionSummary: {
        styleOverrides: {
          root: {
            minHeight: 54,
            transition: "background-color var(--transition-fast)",
            "&:hover": {
              backgroundColor: "var(--surface-subtle)",
            },
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            transition: "background-color var(--transition-fast)",
            "&:hover": {
              backgroundColor: "var(--surface-subtle)",
            },
          },
        },
      },
      MuiListSubheader: {
        styleOverrides: {
          root: {
            backgroundColor: "transparent",
            color: "var(--text-muted)",
            fontWeight: 700,
            fontSize: "0.8125rem",
          },
        },
      },
      MuiToggleButtonGroup: {
        styleOverrides: {
          root: {
            backgroundColor: "var(--surface-subtle)",
            padding: 3,
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border)",
            gap: 3,
          },
          grouped: {
            border: "1px solid transparent",
            borderRadius: "calc(var(--radius-md) - 3px) !important",
            margin: 0,
            "&:not(:first-of-type)": {
              borderLeft: "1px solid transparent",
            },
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            fontWeight: 600,
            color: "var(--text-muted)",
            transition:
              "background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast)",
            "&:hover": {
              backgroundColor: "var(--soft)",
              color: "var(--text)",
            },
            "&.Mui-selected": {
              backgroundColor: isDark ? "var(--accent-soft)" : "var(--surface)",
              borderColor: isDark ? "var(--accent-border)" : "var(--border)",
              color: isDark ? "var(--accent)" : "var(--accent)",
              boxShadow: isDark ? "none" : "0 1px 2px rgba(15, 23, 42, 0.08)",
              "&:hover": {
                backgroundColor: isDark
                  ? "var(--accent-soft)"
                  : "var(--surface)",
              },
            },
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: "var(--surface)",
            backgroundImage: "none",
            borderColor: "var(--border)",
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: "var(--radius-xl)",
            backgroundColor: "var(--surface)",
            backgroundImage: "none",
            border: "1px solid var(--border)",
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: "var(--radius-md)",
            backgroundColor: "var(--surface-raised)",
            backgroundImage: "none",
            border: "1px solid var(--border-strong)",
            boxShadow: "var(--shadow-hover)",
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: "var(--radius-sm)",
            marginInline: 4,
            "&.Mui-selected": {
              backgroundColor: "var(--accent-soft)",
              fontWeight: 600,
            },
          },
        },
      },
      MuiAlert: {
        styleOverrides: {
          root: {
            borderRadius: "var(--radius-md)",
          },
        },
      },
      MuiSnackbarContent: {
        styleOverrides: {
          root: {
            borderRadius: "var(--radius-md)",
          },
        },
      },
      MuiBottomNavigation: {
        styleOverrides: {
          root: {
            backgroundColor: "transparent",
          },
        },
      },
    },
  });
};

const MUI_THEMES = {
  dark: makeTheme(PALETTES.dark),
  light: makeTheme(PALETTES.light),
};

const AppearanceProvider = ({ children }) => {
  const theme = useSyncExternalStore(subscribeToAppearance, getShownTheme);
  const { textSize, hasSigns } = useSyncExternalStore(
    subscribeToAppearance,
    getAppearance
  );

  useEffect(() => {
    const { documentElement } = document;
    documentElement.dataset.theme = theme;
    documentElement.dataset.textSize = textSize;
    documentElement.dataset.signs = hasSigns;
    documentElement.style.fontSize = `${TEXT_SIZES[textSize]}%`;
    // The bar of the browser on a phone.
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", PALETTES[theme].background.default);
  }, [theme, textSize, hasSigns]);

  return (
    <ThemeProvider theme={MUI_THEMES[theme]}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default AppearanceProvider;
