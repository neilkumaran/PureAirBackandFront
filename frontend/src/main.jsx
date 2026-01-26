/**
 * Application Entry Point
 * 
 * Sets up the React app with Material-UI theming and renders the root component
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import App from './App';
import { lightTheme } from './theme';

// Get the root DOM element
const container = document.getElementById('root');
const root = createRoot(container);

// Render app with MUI theme provider and baseline CSS normalization
root.render(
  <ThemeProvider theme={lightTheme}>
    <CssBaseline /> {/* Normalizes CSS across browsers */}
    <App />
  </ThemeProvider>
);