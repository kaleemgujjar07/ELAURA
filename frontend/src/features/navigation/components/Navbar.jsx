import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import { Link, useNavigate } from 'react-router-dom';
import { Badge, Button, Stack, useMediaQuery, useTheme, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { selectUserInfo } from '../../user/UserSlice';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { selectCartItems } from '../../cart/CartSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { selectWishlistItems } from '../../wishlist/WishlistSlice';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import TuneIcon from '@mui/icons-material/Tune';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import { selectProductIsFilterOpen, toggleFilters } from '../../products/ProductSlice';
import { BrandLogo } from '../../../assets/BrandLogo';

export const Navbar = ({ isProductList = false }) => {
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const userInfo = useSelector(selectUserInfo);
  const cartItems = useSelector(selectCartItems) || [];
  const loggedInUser = useSelector(selectLoggedInUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(600));

  const wishlistItems = useSelector(selectWishlistItems) || [];
  const isProductFilterOpen = useSelector(selectProductIsFilterOpen);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleToggleFilters = () => {
    dispatch(toggleFilters());
  };

  const userSettings = loggedInUser?.isAdmin
    ? [
        { name: 'Admin Dashboard', to: '/admin/dashboard' },
        { name: 'Manage Orders', to: '/admin/orders' },
        { name: 'Add New Product', to: '/admin/add-product' },
        { name: 'Logout', to: '/logout' },
      ]
    : [
        { name: 'My Profile', to: '/profile' },
        { name: 'My Orders', to: '/orders' },
        { name: 'Wishlist', to: '/wishlist' },
        { name: 'Logout', to: '/logout' },
      ];

  return (
    <>
      {/* Top Store Announcement Bar */}
      <Box
        sx={{
          backgroundColor: '#0B3B24',
          color: '#FAF9F6',
          py: 0.6,
          px: 2,
          textAlign: 'center',
          fontSize: { xs: '0.72rem', sm: '0.8rem' },
          fontWeight: 500,
          letterSpacing: '0.04rem',
        }}
      >
        🚚 Free Delivery • Cash on Delivery (COD) Available • WhatsApp Orders: +92 322 1122874
      </Box>

      <AppBar
        position="sticky"
        sx={{
          backgroundColor: '#FFFFFF',
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
          borderBottom: '1px solid #E5E7EB',
          color: '#111827',
        }}
      >
        <Toolbar
          sx={{
            py: 1,
            px: { xs: 1.5, sm: 3, md: 5 },
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Brand Logo */}
          <BrandLogo height={isMobile ? 44 : 54} />

          {/* Right Action Icons & Auth Controls */}
          <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 2 }}>
            {/* Filter Button on Product List Page */}
            {isProductList && (
              <Tooltip title="Filter Products">
                <IconButton onClick={handleToggleFilters} size="small" sx={{ color: '#0B3B24' }}>
                  <TuneIcon sx={{ color: isProductFilterOpen ? '#D4AF37' : '#0B3B24' }} />
                </IconButton>
              </Tooltip>
            )}

            {/* Wishlist */}
            <Tooltip title="Wishlist">
              <IconButton component={Link} to="/wishlist" size="small" sx={{ color: '#0B3B24' }}>
                <Badge badgeContent={wishlistItems.length} color="secondary">
                  <FavoriteBorderIcon fontSize={isMobile ? 'medium' : 'large'} />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Cart */}
            <Tooltip title="Bag">
              <IconButton component={Link} to="/cart" size="small" sx={{ color: '#0B3B24' }}>
                <Badge badgeContent={cartItems.length} color="secondary">
                  <ShoppingBagOutlinedIcon fontSize={isMobile ? 'medium' : 'large'} />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* If Logged In: Avatar & Profile Dropdown */}
            {loggedInUser ? (
              <>
                <Tooltip title="Account settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0.5 }}>
                    <Avatar
                      sx={{
                        width: 34,
                        height: 34,
                        bgcolor: '#0B3B24',
                        color: '#D4AF37',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                      }}
                    >
                      {userInfo?.name ? userInfo.name.charAt(0).toUpperCase() : 'U'}
                    </Avatar>
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '45px' }}
                  id="menu-appbar"
                  anchorEl={anchorElUser}
                  anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                  keepMounted
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #eee' }}>
                    <Typography variant="body2" fontWeight={600} color="#0B3B24">
                      {userInfo?.name || 'Customer'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {userInfo?.email}
                    </Typography>
                    {loggedInUser.isAdmin && (
                      <Box sx={{ mt: 0.5 }}>
                        <Typography
                          variant="caption"
                          sx={{
                            bgcolor: '#0B3B24',
                            color: '#D4AF37',
                            px: 1,
                            py: 0.2,
                            borderRadius: '4px',
                            fontWeight: 600,
                          }}
                        >
                          ADMIN
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {userSettings.map((setting) => (
                    <MenuItem
                      key={setting.name}
                      onClick={handleCloseUserMenu}
                      component={Link}
                      to={setting.to}
                    >
                      <Typography sx={{ color: '#1A2520', fontSize: '0.9rem' }}>
                        {setting.name}
                      </Typography>
                    </MenuItem>
                  ))}
                </Menu>
              </>
            ) : (
              /* Visitor / Guest User: Show Login / Register */
              <Stack direction="row" spacing={1} alignItems="center">
                <Button
                  component={Link}
                  to="/login"
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: '#0B3B24',
                    color: '#0B3B24',
                    fontWeight: 600,
                    px: { xs: 1.2, sm: 2 },
                    fontSize: { xs: '0.75rem', sm: '0.85rem' },
                    '&:hover': {
                      borderColor: '#0B3B24',
                      backgroundColor: 'rgba(11, 59, 36, 0.05)',
                    },
                  }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/signup"
                  variant="contained"
                  size="small"
                  sx={{
                    display: { xs: 'none', sm: 'inline-flex' },
                    backgroundColor: '#0B3B24',
                    color: '#FAF9F6',
                    fontWeight: 600,
                    px: 2,
                    fontSize: '0.85rem',
                    '&:hover': {
                      backgroundColor: '#062315',
                    },
                  }}
                >
                  Register
                </Button>
              </Stack>
            )}
          </Stack>
        </Toolbar>
      </AppBar>
    </>
  );
};