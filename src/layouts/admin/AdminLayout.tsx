import React, { useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Badge,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Outlet, useNavigate } from 'react-router';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Business as VendorIcon,
  BarChart as AnalyticsIcon,
  CreditCard as SubscriptionIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const DRAWER_WIDTH = 260;

const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { user, logout } = useAuth();
  
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    if (isMobile) {
      setDrawerOpen(false);
    }
  };

  const drawerContent = (
    <Box>
      <Box sx={{ p: 2, textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <Avatar
          sx={{
            width: 60,
            height: 60,
            margin: '0 auto',
            mb: 1,
            background: 'rgba(255, 255, 255, 0.3)',
          }}
        >
          {user?.name.charAt(0).toUpperCase()}
        </Avatar>
        <Typography variant="h6" sx={{ color: 'white' }}>Admin Panel</Typography>
        <Typography variant="caption" sx={{ opacity: 0.9 }}>
          Super Admin
        </Typography>
      </Box>
      
      <List sx={{ pt: 2 }}>
        <ListItem
          button
          onClick={() => handleNavigation('/admin/dashboard')}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(102, 126, 234, 0.1)',
            },
          }}
        >
          <ListItemIcon>
            <DashboardIcon sx={{ color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>

        <ListItem
          button
          onClick={() => handleNavigation('/admin/vendors')}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(102, 126, 234, 0.1)',
            },
          }}
        >
          <ListItemIcon>
            <VendorIcon sx={{ color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText primary="Vendors" />
        </ListItem>

        <ListItem
          button
          onClick={() => handleNavigation('/admin/analytics')}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(102, 126, 234, 0.1)',
            },
          }}
        >
          <ListItemIcon>
            <AnalyticsIcon sx={{ color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText primary="Analytics" />
        </ListItem>

        <ListItem
          button
          onClick={() => handleNavigation('/admin/subscriptions')}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(102, 126, 234, 0.1)',
            },
          }}
        >
          <ListItemIcon>
            <SubscriptionIcon sx={{ color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText primary="Subscriptions" />
        </ListItem>
      </List>

      <Divider sx={{ mt: 2 }} />
      
      <List>
        <ListItem
          button
          onClick={() => handleNavigation('/admin/settings')}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(102, 126, 234, 0.1)',
            },
          }}
        >
          <ListItemIcon>
            <SettingsIcon sx={{ color: '#667eea' }} />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 4px 20px 0 rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            {drawerOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>

          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Wedding Vendor Hub - Admin
          </Typography>

          <IconButton color="inherit">
            <Badge badgeContent={5} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <IconButton
            color="inherit"
            onClick={handleProfileMenuOpen}
            sx={{ ml: 1 }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                background: 'rgba(255, 255, 255, 0.3)',
              }}
            >
              A
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={profileMenuAnchor}
            open={Boolean(profileMenuAnchor)}
            onClose={handleProfileMenuClose}
          >
            <MenuItem onClick={() => handleNavigation('/admin/settings')}>
              <SettingsIcon sx={{ mr: 1 }} /> Settings
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1 }} /> Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={drawerOpen}
        onClose={handleDrawerToggle}
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            top: { xs: 56, sm: 64 },
            height: 'calc(100% - 56px)',
            '@media (min-width:600px)': {
              height: 'calc(100% - 64px)',
            },
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          mt: { xs: 7, sm: 8 },
          ml: { xs: 0, sm: `${DRAWER_WIDTH}px` },
          transition: 'margin 0.3s ease',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;
