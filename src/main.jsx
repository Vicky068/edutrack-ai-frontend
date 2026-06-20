import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'
import App from './App'
import store from './store/store'
import './index.css'
import { setAuthToken } from './api/axios'
import { initSocket, closeSocket } from './socket'

// initialize auth token from localStorage
const token = localStorage.getItem('token')
if (token) setAuthToken(token)
if (token) initSocket(token)

const theme = createTheme({
  palette: {
    primary: {
      main: '#1e3d59', // Navy Blue
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff9100', // Vibrant Orange
      contrastText: '#ffffff',
    },
    background: {
      default: '#f4f6f9',
      paper: '#ffffff',
    },
    text: {
      primary: '#1e3d59',
      secondary: '#5c6b73',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, color: '#1e3d59', letterSpacing: '-0.02em' },
    h2: { fontWeight: 800, color: '#1e3d59', letterSpacing: '-0.01em' },
    h3: { fontWeight: 700, color: '#1e3d59' },
    h4: { fontWeight: 700, color: '#1e3d59' },
    h5: { fontWeight: 600, color: '#1e3d59' },
    h6: { fontWeight: 600, color: '#1e3d59' },
    button: { textTransform: 'none' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontWeight: 700,
          padding: '8px 20px',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 6px 20px rgba(30, 61, 89, 0.12)',
          },
        },
        containedSecondary: {
          '&:hover': {
            boxShadow: '0 6px 20px rgba(255, 145, 0, 0.35)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0px 10px 30px rgba(30, 61, 89, 0.03)',
          border: '1px solid rgba(30, 61, 89, 0.05)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(30, 61, 89, 0.3)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#ff9100',
          },
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(30, 61, 89, 0.03)',
          '& .MuiTableCell-root': {
            fontWeight: 700,
            color: '#1e3d59',
            textTransform: 'uppercase',
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(30, 61, 89, 0.06)',
          padding: '12px 16px',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontWeight: 700,
          fontSize: '0.9rem',
          textTransform: 'none',
          minWidth: 100,
          transition: 'all 0.2s',
          '&.Mui-selected': {
            color: '#ff9100',
          },
        },
      },
    },
  },
})

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
)

