import { createTheme } from '@mui/material/styles';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3d7042', // dark green
      light: '#71B793', // light green
      dark: '#507060', // darker green
    },
    secondary: {
      main: '#8A1B6A', // purple
      light: '#f8c1f8', // lighter purple
      dark: '#6a4c8f', // dark purple (adjusted to match the scheme)
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#2FAD3B', // dark green
      secondary: '#507060', // darker green
      tertiary: '#8A1B6A', // purple
    },
    error: {
      main: '#d32f2f',
    },
    warning: {
      main: '#f8c1f8', // lighter purple
    },
    info: {
      main: '#71B793', // light green
    },
    success: {
      main: '#2FAD3B', // dark green
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      color: '#2FAD3B',
    },
    h2: {
      color: '#2FAD3B',
    },
    h3: {
      color: '#8A1B6A',
    },
    h4: {
      color: '#8A1B6A',
    },
    h5: {
      color: '#2FAD3B',
    },
    h6: {
      color: '#2FAD3B',
    },
    subtitle1: {
      color: '#8A1B6A',
    },
    subtitle2: {
      color: '#8A1B6A',
    },
    body1: {
      color: '#507060',
    },
    body2: {
      color: '#2FAD3B',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
        containedPrimary: {
          backgroundColor: '#165b1d',
          '&:hover': {
            backgroundColor: '#507060',
          },
        },
        containedSecondary: {
          backgroundColor: '#8A1B6A',
          '&:hover': {
            backgroundColor: '#6a4c8f',
          },
        },
        containedTertiary: {
          backgroundColor: '#f8c1f8',
          '&:hover': {
            backgroundColor: '#8A1B6A',
          },
        },
        outlinedPrimary: {
          borderColor: '#2FAD3B',
          color: '#2FAD3B',
        },
        outlinedSecondary: {
          borderColor: '#8A1B6A',
          color: '#8A1B6A',
        },
        outlinedTertiary: {
          borderColor: '#f8c1f8',
          color: '#f8c1f8',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          borderRadius: 12,
          boxShadow: '0 4px 6px rgba(47,173,59,0.2)',
          '&:hover': {
            boxShadow: '0 6px 8px rgba(138,27,106,0.3)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: '#2FAD3B',
        },
      },
    },
    MuiFooter: {
      styleOverrides: {
        root: {
          backgroundColor: '#8A1B6A',
          color: '#ffffff',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#2FAD3B',
          '&:hover': {
            backgroundColor: 'rgba(47,173,59,0.1)',
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: '#8A1B6A',
          '&:hover': {
            color: '#6a4c8f',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backgroundColor: '#f8c1f8',
          color: '#8A1B6A',
        },
      },
    },
  },
});

export { lightTheme };