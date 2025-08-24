import React, { useState } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Card,
  CardContent,
  CardActions,
  Paper,
  Chip,
  Avatar,
  AppBar,
  Toolbar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Switch,
  Slider,
  Rating,
  Tabs,
  Tab,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Fab,
  IconButton,
  Menu,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Checkbox,
  Radio,
  RadioGroup,
  FormControlLabel,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Badge,
  Tooltip,
  Snackbar,
  LinearProgress,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Star as StarIcon,
  Favorite as FavoriteIcon,
  Add as AddIcon,
  Settings as SettingsIcon,
  ExpandMore as ExpandMoreIcon,
  Notifications as NotificationsIcon,
  Search as SearchIcon
} from '@mui/icons-material';

// Create the dark futuristic theme
const theme = createTheme({
  palette: {
    mode: 'dark',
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
      fontWeight: 700,
      letterSpacing: '0.2px',
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '0.2px',
    },
    h3: {
      fontWeight: 600,
      letterSpacing: '0.2px',
    },
    h4: {
      fontWeight: 600,
      letterSpacing: '0.2px',
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '0.2px',
    },
    h6: {
      fontWeight: 600,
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

// Demo Component
function MUIThemeDemo() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(30);
  const [switchValue, setSwitchValue] = useState(true);

  const sampleData = [
    { id: 1, name: 'Quantum Processor', status: 'Active', score: 98 },
    { id: 2, name: 'Neural Network', status: 'Training', score: 87 },
    { id: 3, name: 'Data Core', status: 'Syncing', score: 95 },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* Header */}
      <AppBar position="sticky">
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'conic-gradient(from 210deg, #6ae3ff, #b794f6)',
                boxShadow: '0 0 40px rgba(106,227,255,0.35), inset 0 0 35px rgba(255,255,255,0.15)',
                position: 'relative',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  inset: '2px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), rgba(255,255,255,0) 55%)',
                },
              }}
            />
            <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '0.2px' }}>
              MUI Dark Theme
            </Typography>
            <Chip label="v2.1.0" size="small" />
          </Box>
          <Badge badgeContent={4} color="primary">
            <IconButton color="inherit">
              <NotificationsIcon />
            </IconButton>
          </Badge>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 250, p: 2 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Navigation</Typography>
          <List>
            {['Dashboard', 'Analytics', 'Settings', 'Profile'].map((text, index) => (
              <ListItem button key={text} sx={{ borderRadius: '12px', mb: 1 }}>
                <ListItemIcon>
                  <HomeIcon color="primary" />
                </ListItemIcon>
                <ListItemText primary={text} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h3" sx={{ mb: 4, textAlign: 'center' }}>
          Futuristic MUI Components
        </Typography>

        {/* Tabs */}
        <Paper sx={{ mb: 4 }}>
          <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ px: 2 }}>
            <Tab label="Components" />
            <Tab label="Forms" />
            <Tab label="Data Display" />
            <Tab label="Feedback" />
          </Tabs>
          
          {/* Tab Panel 0 - Components */}
          {tabValue === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h5" gutterBottom>Buttons</Typography>
                      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
                        <Button variant="contained">Primary</Button>
                        <Button variant="outlined">Outlined</Button>
                        <Button variant="text">Text</Button>
                      </Box>
                      
                      <Typography variant="h6" gutterBottom>Chips & Avatars</Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                        <Chip label="React" />
                        <Chip label="MUI" color="primary" />
                        <Chip label="TypeScript" color="secondary" />
                        <Avatar>A</Avatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>B</Avatar>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h5" gutterBottom>Interactive Elements</Typography>
                      <Box sx={{ mb: 2 }}>
                        <Typography gutterBottom>Slider Value: {sliderValue}</Typography>
                        <Slider
                          value={sliderValue}
                          onChange={(e, v) => setSliderValue(v)}
                          valueLabelDisplay="auto"
                        />
                      </Box>
                      
                      <Box sx={{ mb: 2 }}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={switchValue}
                              onChange={(e) => setSwitchValue(e.target.checked)}
                            />
                          }
                          label="Enable Notifications"
                        />
                      </Box>

                      <Box sx={{ mb: 2 }}>
                        <Typography gutterBottom>Rating</Typography>
                        <Rating defaultValue={4} />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Tab Panel 1 - Forms */}
          {tabValue === 1 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h5" gutterBottom>Form Fields</Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <TextField label="Username" fullWidth />
                        <TextField label="Email" type="email" fullWidth />
                        <TextField label="Message" multiline rows={3} fullWidth />
                        
                        <FormControl fullWidth>
                          <InputLabel>Category</InputLabel>
                          <Select label="Category" defaultValue="">
                            <MenuItem value="tech">Technology</MenuItem>
                            <MenuItem value="design">Design</MenuItem>
                            <MenuItem value="business">Business</MenuItem>
                          </Select>
                        </FormControl>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h5" gutterBottom>Selections</Typography>
                      <Box sx={{ mb: 3 }}>
                        <Typography gutterBottom>Checkboxes</Typography>
                        <FormControlLabel control={<Checkbox />} label="Option 1" />
                        <FormControlLabel control={<Checkbox defaultChecked />} label="Option 2" />
                      </Box>

                      <Box>
                        <Typography gutterBottom>Radio Buttons</Typography>
                        <RadioGroup defaultValue="option1">
                          <FormControlLabel value="option1" control={<Radio />} label="Option 1" />
                          <FormControlLabel value="option2" control={<Radio />} label="Option 2" />
                        </RadioGroup>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Tab Panel 2 - Data Display */}
          {tabValue === 2 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Typography variant="h5" gutterBottom>Data Table</Typography>
                      <TableContainer>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>Component</TableCell>
                              <TableCell>Status</TableCell>
                              <TableCell align="right">Performance</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {sampleData.map((row) => (
                              <TableRow key={row.id}>
                                <TableCell>{row.name}</TableCell>
                                <TableCell>
                                  <Chip 
                                    label={row.status} 
                                    color={row.status === 'Active' ? 'success' : 'primary'}
                                    size="small"
                                  />
                                </TableCell>
                                <TableCell align="right">{row.score}%</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>System Information</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        Advanced quantum processing core with neural network integration.
                        Real-time data synchronization and predictive analytics enabled.
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>Progress Indicators</Typography>
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" gutterBottom>Linear Progress</Typography>
                        <LinearProgress variant="determinate" value={75} />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <CircularProgress size={30} />
                        <Typography variant="body2">Processing...</Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Tab Panel 3 - Feedback */}
          {tabValue === 3 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Alert severity="success" sx={{ mb: 2 }}>
                    System successfully updated to version 2.1.0
                  </Alert>
                  <Alert severity="info" sx={{ mb: 2 }}>
                    New features are now available in the dashboard
                  </Alert>
                  <Alert severity="warning" sx={{ mb: 2 }}>
                    Maintenance window scheduled for tomorrow
                  </Alert>
                  <Alert severity="error">
                    Connection to external API failed
                  </Alert>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h5" gutterBottom>Dialogs & Feedback</Typography>
                      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                        <Button 
                          variant="contained" 
                          onClick={() => setDialogOpen(true)}
                        >
                          Open Dialog
                        </Button>
                        <Button 
                          variant="outlined"
                          onClick={() => setSnackbarOpen(true)}
                        >
                          Show Snackbar
                        </Button>
                        <Tooltip title="Advanced Settings">
                          <IconButton>
                            <SettingsIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card>
                    <CardContent>
                      <Typography variant="h5" gutterBottom>Stepper</Typography>
                      <Stepper activeStep={1}>
                        <Step>
                          <StepLabel>Initialize</StepLabel>
                        </Step>
                        <Step>
                          <StepLabel>Process</StepLabel>
                        </Step>
                        <Step>
                          <StepLabel>Complete</StepLabel>
                        </Step>
                      </Stepper>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Box>
          )}
        </Paper>

        {/* Floating Action Button */}
        <Fab
          color="primary"
          sx={{ position: 'fixed', bottom: 24, right: 24 }}
          onClick={(e) => setAnchorEl(e.currentTarget)}
        >
          <AddIcon />
        </Fab>

        {/* Context Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>New Project</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Import Data</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Export Results</MenuItem>
        </Menu>

        {/* Dialog */}
        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Quantum Processing Configuration</DialogTitle>
          <DialogContent>
            <Typography paragraph>
              Configure the quantum processing parameters for optimal performance.
              This will affect system-wide computational efficiency.
            </Typography>
            <TextField
              label="Processing Frequency"
              fullWidth
              margin="normal"
              defaultValue="2.4 GHz"
            />
            <TextField
              label="Neural Network Layers"
              fullWidth
              margin="normal"
              type="number"
              defaultValue="128"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={() => setDialogOpen(false)}>
              Apply Settings
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          message="Settings updated successfully!"
        />
      </Container>
    </ThemeProvider>
  );
}

export default MUIThemeDemo;