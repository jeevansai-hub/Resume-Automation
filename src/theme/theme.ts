import { createTheme, ThemeOptions } from '@mui/material/styles';
import { PaletteMode } from '@mui/material';

// Define the color palette as specified in requirements
const getDesignTokens = (mode: PaletteMode): ThemeOptions => ({
  palette: {
    mode,
    primary: {
      main: '#0A2647', // Navy
      light: '#144272',
      dark: '#081F3A',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#05BFDB', // Teal
      light: '#0FCFEB',
      dark: '#049BB2',
      contrastText: '#000000',
    },
    warning: {
      main: '#FFC107', // Amber
      light: '#FFD54F',
      dark: '#FFA000',
      contrastText: '#000000',
    },
    background: {
      default: mode === 'light' ? '#F5F5F5' : '#121212',
      paper: mode === 'light' ? '#FFFFFF' : '#1E1E1E',
    },
    text: {
      primary: mode === 'light' ? '#0A2647' : '#FFFFFF',
      secondary: mode === 'light' ? '#555555' : '#AAAAAA',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 500,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 500,
        },
        containedPrimary: {
          '&:hover': {
            backgroundColor: '#144272',
          },
        },
        containedSecondary: {
          '&:hover': {
            backgroundColor: '#0FCFEB',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: mode === 'light' 
            ? '0px 2px 4px rgba(0, 0, 0, 0.05), 0px 4px 6px rgba(0, 0, 0, 0.05)' 
            : '0px 2px 4px rgba(0, 0, 0, 0.2), 0px 4px 6px rgba(0, 0, 0, 0.2)',
        },
      },
    },
  },
});

// Create theme instances for light and dark modes
export const lightTheme = createTheme(getDesignTokens('light'));
export const darkTheme = createTheme(getDesignTokens('dark'));

// Export a function to get the appropriate theme based on mode
export const getTheme = (mode: PaletteMode) => {
  return mode === 'light' ? lightTheme : darkTheme;
};