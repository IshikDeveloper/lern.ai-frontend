import { Button, IconButton, InputAdornment, Link as MUILink, Paper, Stack, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router';

const Signup = () => {
  const { theme } = useTheme();
  const [showed, setShowed] = useState(false);
  return (
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh',}}>
        <Paper elevation={3} sx={{display: "flex", justifyContent: "center", alignItems: "center", width: "500px"}}>
            <Stack direction={"column"}>
            <Typography variant='h2' sx={{margin: "5px"}}>Sign Up</Typography>
            <Typography variant='h5' sx={{margin: "5px"}}>make an good password</Typography>
            <TextField label="Username" sx={{margin: "5px", width: "475px"}} helperText="your username will be unchangeable. so don't make it cringe."/>
            <TextField label="Email" sx={{margin: "5px", width: "475px"}}/>
            <TextField label="Password" sx={{margin: "5px", width: "475px"}} type={showed ? 'text' : 'password'}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton onClick={() => setShowed(!showed)}>
                        {showed ? <Visibility/> : <VisibilityOff/>}
                      </IconButton>
                    </InputAdornment>
                  )
                }
              }}
            />
            <TextField label="Confirm Password" sx={{margin: "5px", width: "475px"}} type='password' helperText="We care about safety"/>
            <MUILink align='center' component={RouterLink} to={'/login'}>Already have an lern.ai Account? Log In here!</MUILink>
            <Button sx={{margin: "5px"}} variant='contained'>Create Account</Button>
            </Stack>
        </Paper>
    </div>
  )
}

export default Signup