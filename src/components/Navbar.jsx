import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import { Link, NavLink } from 'react-router-dom';
import CustomSearch from './CustumSearch';
import { useSelector } from 'react-redux';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import StarsIcon from '@mui/icons-material/Stars';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const favoritesCount = useSelector(state => state.favorites?.items?.length || 0);

  const navbarList = [
    { id: 1, to: '/', title: 'Home', icon: <PlayCircleIcon /> },
    { id: 2, to: '/movies', title: 'Movies', icon: <StarsIcon /> },
    { id: 3, to: '/favorites', title: 'Favorites', icon: <FavoriteIcon /> },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box sx={{ width: 250, bgcolor: '#0b0e14', height: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon sx={{ color: '#00d4ff' }} />
        </IconButton>
      </Box>
      <List>
        {navbarList.map(item => (
          <ListItem key={item.id} disablePadding>
            <NavLink to={item.to} style={{ width: '100%' }} onClick={handleDrawerToggle}>
              <ListItemButton sx={{ color: '#fff', '&:hover': { color: '#00d4ff', bgcolor: 'rgba(0, 212, 255, 0.1)' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                  {item.icon}
                  <ListItemText primary={item.title} sx={{ ml: 2 }} />
                </Box>
              </ListItemButton>
            </NavLink>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        position="sticky" 
        sx={{ bgcolor: '#0b0e14', borderBottom: '1px solid #2d3748', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', gap: { xs: 1, sm: 2, md: 4 }, px: { xs: 1, sm: 2, md: 3 } }}>
          <Link to="/" className='text-[#00d4ff] text-[20px] sm:text-[24px] md:text-[28px] font-black tracking-tighter whitespace-nowrap'>
            SANJAR'S<span className='text-white'>TECH</span>
          </Link>
          
          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', flexGrow: 1, gap: 1 }}>
            {navbarList.map(item => (
              <NavLink key={item.id} to={item.to} className={({isActive}) => 
                  `flex items-center px-2 py-1 transition-all duration-300 ${isActive ? 'text-[#00d4ff]' : 'text-white hover:text-[#00d4ff]'}`}>
                {item.icon}
                <span className="ml-1 font-bold">{item.title}</span>
              </NavLink>
            ))}
          </Box>

          {/* Search & Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1, md: 2 } }}>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <CustomSearch />
            </Box>
            <IconButton component={Link} to="/favorites" sx={{ color: '#fff', '&:hover': { color: '#00d4ff' } }}>
              <Badge badgeContent={favoritesCount} sx={{ '& .MuiBadge-badge': { bgcolor: '#00d4ff', color: '#000', fontSize: '0.7rem' } }}>
                <FavoriteIcon />
              </Badge>
            </IconButton>
            
            {/* Mobile Menu Button */}
            <IconButton 
              sx={{ display: { xs: 'flex', md: 'none' }, color: '#fff', '&:hover': { color: '#00d4ff' } }}
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
        
        {/* Mobile Search */}
        <Box sx={{ display: { xs: 'block', sm: 'none' }, bgcolor: '#161b22', p: 1 }}>
          <CustomSearch />
        </Box>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { bgcolor: '#0b0e14', color: '#fff', borderRight: '1px solid #2d3748' },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
}