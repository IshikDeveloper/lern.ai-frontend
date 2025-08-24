import { Button, IconButton, InputAdornment, Paper, Stack, TextField, Typography, Link as MUILink } from '@mui/material'
import React, { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate(); // ✅ fixed
  const { theme } = useTheme();
  const [showed, setShowed] = useState(false);

  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh'}}>
      <Paper elevation={3} sx={{display: "flex", justifyContent: "center", alignItems: "center", width: "500px"}}>
        <Stack direction="column">
          <Typography variant='h2' sx={{margin: "5px"}}>Log in</Typography>
          <Typography variant='h5' sx={{margin: "5px"}}>Log into lern.ai</Typography>

          <TextField label="Username Or Email" sx={{margin: "5px", width: "475px"}}/>

          <TextField
            label="Password"
            sx={{margin: "5px", width: "475px"}}
            type={showed ? 'text' : 'password'}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <IconButton onClick={() => setShowed(!showed)}>
                    {showed ? <Visibility/> : <VisibilityOff/>}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />

          {/* ✅ Correct way to use a navigation link */}
          <MUILink component={RouterLink} to="/signup" align="center">
            New To lern.ai? Sign up here!
          </MUILink>

          <Button
            sx={{margin: "5px"}}
            variant='contained'
            onClick={() => navigate('/dashboard')} // ✅ example usage
          >
            Log In
          </Button>
        </Stack>
      </Paper>
    </div>
  )
}

export default Login
