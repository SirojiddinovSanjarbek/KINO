import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import { Link, NavLink } from 'react-router-dom';
import CustomSearch from './CustumSearch';
import { useSelector } from 'react-redux';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import StarsIcon from '@mui/icons-material/Stars';

export default function Navbar() {
  const favoritesCount = useSelector(state => state.favorites?.items?.length || 0);

  const navbarList = [
    { id: 1, to: '/', title: 'Home', icon: <PlayCircleIcon /> },
    { id: 2, to: '/movies', title: 'Movies', icon: <StarsIcon /> },
    { id: 3, to: '/favorites', title: 'Favorites', icon: <FavoriteIcon /> },
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        position="sticky" 
        sx={{ bgcolor: '#0b0e14', borderBottom: '1px solid #2d3748',boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
        }}>
        <Toolbar>
          <Link to="/" className='text-[#00d4ff] text-[28px] font-black mr-10 tracking-tighter'>
            SANJAR'S<span className='text-white'>TECH</span>
          </Link>
          
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            {navbarList.map(item => (
              <NavLink key={item.id} to={item.to} className={({isActive}) => 
                  `flex items-center mx-4 transition-all duration-300 ${isActive ? 'text-[#00d4ff]' : 'text-white hover:text-[#00d4ff]'}`}>
                {item.icon}
                <span className="ml-1 font-bold">{item.title}</span>
              </NavLink>
            ))}
          </Box>
          <CustomSearch />
          <IconButton component={Link} to="/favorites" sx={{ color: '#fff', ml: 2, '&:hover': { color: '#00d4ff' } }}>
          <Badge badgeContent={favoritesCount} sx={{ '& .MuiBadge-badge': { bgcolor: '#00d4ff', color: '#000' } }}>
            <FavoriteIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>
    </Box>
  );
}