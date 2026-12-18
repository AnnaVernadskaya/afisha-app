import { createTheme } from '@mui/material/styles';

const ink = '#1d1d1b';
const accent = '#c98a1b';

const theme = createTheme({
  palette: {
    primary: { main: ink },
    secondary: { main: accent },
    background: {
      default: '#f3ede2',
      paper: '#fffdf8',
    },
    text: { primary: ink },
  },

  shape: { borderRadius: 0 },

  typography: {
    fontFamily: '"PT Sans", Arial, sans-serif',
    h4: { fontFamily: '"Oswald", sans-serif', fontWeight: 700, textTransform: 'uppercase' },
    h5: { fontFamily: '"Oswald", sans-serif', fontWeight: 700, textTransform: 'uppercase' },
    h6: { fontFamily: '"Oswald", sans-serif', fontWeight: 500 },
    button: { fontWeight: 700 },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: 'radial-gradient(#d8cfbf 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: {
          border: `1px solid ${ink}`,
          boxShadow: `5px 5px 0 ${ink}`,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
  },
});

export default theme;
