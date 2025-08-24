import React, { createContext, useContext } from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material';

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: '#6ae3ff',
      dark: '#4ac5d9',
      light: '#8ef7ff',
    },
    secondary: {
      main: '#b794f6',
      dark: '#9575d9',
      light: '#c9a9f7',
    },
    background: {
      default: '#0b0f14',
      paper: '#0f1620',
    },
    text: {
      primary: '#e6edf3',
      secondary: '#9fb0c2',
    },
    error: {
      main: '#ff6b6b',
    },
    success: {
      main: '#8ef7c5',
    },
    divider: 'rgba(255,255,255,0.10)',
  },
  typography: {
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Ubuntu, Cantarell, "Noto Sans", "Helvetica Neue", Arial',
    h1: {
      fontWeight: 500,
      letterSpacing: '0.2px',
    },
    h2: {
      fontWeight: 500,
      letterSpacing: '0.2px',
    },
    h3: {
      fontWeight: 500,
      letterSpacing: '0.2px',
    },
    h4: {
      fontWeight: 500,
      letterSpacing: '0.2px',
    },
    h5: {
      fontWeight: 500,
      letterSpacing: '0.2px',
    },
    h6: {
      fontWeight: 500,
      letterSpacing: '0.2px',
    },
  },
  shape: {
    borderRadius: 18,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: `
            radial-gradient(1200px 800px at 20% -10%, rgba(106,227,255,0.08), transparent 60%),
            radial-gradient(800px 600px at 120% 10%, rgba(183,148,246,0.08), transparent 60%),
            #0b0f14
          `,
          backgroundAttachment: 'fixed',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.00))',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '24px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          backdropFilter: 'blur(6px)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.00))',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '24px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
          backdropFilter: 'blur(6px)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          fontWeight: 600,
          textTransform: 'none',
          transition: 'transform 0.08s ease',
          '&:active': {
            transform: 'translateY(1px)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
          color: '#061017',
          boxShadow: '0 6px 20px rgba(106,227,255,0.25)',
          '&:hover': {
            background: 'linear-gradient(135deg, #4ac5d9, #9575d9)',
            boxShadow: '0 8px 25px rgba(106,227,255,0.35)',
          },
        },
        outlined: {
          border: '1px solid rgba(255,255,255,0.10)',
          color: '#9fb0c2',
          background: 'transparent',
          '&:hover': {
            border: '1px solid rgba(106,227,255,0.6)',
            background: 'rgba(106,227,255,0.08)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            background: '#0c131b',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '18px',
            '& fieldset': {
              border: 'none',
            },
            '&:hover': {
              border: '1px solid rgba(255,255,255,0.20)',
            },
            '&.Mui-focused': {
              border: '1px solid rgba(106,227,255,0.6)',
              boxShadow: '0 0 0 2px rgba(106,227,255,0.15)',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '999px',
          backdropFilter: 'blur(6px)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, rgba(106,227,255,0.25), rgba(183,148,246,0.25))',
          border: '1px solid rgba(255,255,255,0.12)',
          color: '#e8fbff',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(15,22,32,0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: '#0f1620',
          border: '1px solid rgba(255,255,255,0.10)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: '#0f1620',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '24px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
          color: '#061017',
          boxShadow: '0 6px 20px rgba(106,227,255,0.25)',
          '&:hover': {
            background: 'linear-gradient(135deg, #4ac5d9, #9575d9)',
            boxShadow: '0 8px 25px rgba(106,227,255,0.35)',
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          background: '#0c131b',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '18px',
          '& .MuiOutlinedInput-notchedOutline': {
            border: 'none',
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '18px !important',
          '&:before': {
            display: 'none',
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '18px',
          border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(6px)',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.10)',
          borderRadius: '999px',
          '& .MuiLinearProgress-bar': {
            background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
          },
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-root': {
            borderBottom: '1px solid rgba(255,255,255,0.10)',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
          },
          '& .MuiTabs-indicator': {
            background: 'linear-gradient(135deg, #6ae3ff, #b794f6)',
            height: '3px',
            borderRadius: '3px',
          },
        },
      },
    },
  },
});

// Create the theme context
const ThemeContext = createContext();

// Theme provider component
export const ThemeProvider = ({ children }) => {
  return (
    <ThemeContext.Provider value={theme}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

// Custom hook to use the theme
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default theme;