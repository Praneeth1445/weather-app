import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>Weather Dashboard</Typography>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" component={Link} to="/weekly">Weekly</Button>
        <Button color="inherit" component={Link} to="/charts">Charts</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
