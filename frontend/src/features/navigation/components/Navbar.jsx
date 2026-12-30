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
import { DISPLAY_PHONE } from '../../../constants';
import { SLIDE_JEWELLERY, SLIDE_BAGS, SLIDE_WATCHES } from '../../../assets/modelSlides';
import { ELAURA_LOGO } from '../../../assets/elauraLogo';
const NAV_CATS = [
  { label: 'Bags', img: SLIDE_BAGS },
  { label: 'Jewellery', img: SLIDE_JEWELLERY },
  { label: 'Watches', img: SLIDE_WATCHES },
  { label: 'Perfume', img: ELAURA_LOGO },
];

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
          <BrandLogo height={isMobile ? 36 : 54} />

          {/* Category links — click filters that category on homepage */}
          <Stack direction="row" spacing={{ sm: 2, md: 4 }} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {NAV_CATS.map(({ label, img }) => (
              <Button key={label} onClick={() => navigate(`/?cat=${label}`)}
                sx={{ color: '#23141B', fontWeight: 700, fontSize: '0.95rem', letterSpacing: 0.5, textTransform: 'none',
                  '&:hover': { color: '#C89B3C', backgroundColor: 'transparent' } }}>
                <Box component="img" src={img} alt={label} sx={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover', border: '2px solid #C89B3C', mr: 1 }} />
                {label}
              </Button>
            ))}
          </Stack>

          {/* Right Action Icons & Auth Controls */}
          <Stack direction="row" alignItems="center" spacing={{ xs: 0.25, sm: 2 }}>
            {/* Filter Button on Product List Page */}
            {isProductList && (
              <Tooltip title="Filter Products">
                <IconButton onClick={handleToggleFilters} size="small" sx={{ color: '#4A192C' }}>
                  <TuneIcon sx={{ color: isProductFilterOpen ? '#C89B3C' : '#4A192C' }} />
                </IconButton>
              </Tooltip>
            )}

            {/* Wishlist */}
            <Tooltip title="Wishlist">
              <IconButton component={Link} to="/wishlist" size="small" sx={{ color: '#4A192C' }}>
                <Badge badgeContent={wishlistItems.length} color="secondary">
                  <FavoriteBorderIcon fontSize={isMobile ? 'medium' : 'large'} />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Cart */}
            <Tooltip title="Bag">
              <IconButton component={Link} to="/cart" size="small" sx={{ color: '#4A192C' }}>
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
                        bgcolor: '#4A192C',
                        color: '#C89B3C',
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
                    <Typography variant="body2" fontWeight={600} color="#4A192C">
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
                            bgcolor: '#4A192C',
                            color: '#C89B3C',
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
                      <Typography sx={{ color: '#23141B', fontSize: '0.9rem' }}>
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
                    borderColor: '#4A192C',
                    color: '#4A192C',
                    fontWeight: 600,
                    px: { xs: 1.2, sm: 2 },
                    fontSize: { xs: '0.75rem', sm: '0.85rem' },
                    '&:hover': {
                      borderColor: '#4A192C',
                      backgroundColor: 'rgba(74, 25, 44, 0.06)',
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
                    backgroundColor: '#4A192C',
                    color: '#FAF7F4',
                    fontWeight: 600,
                    px: 2,
                    fontSize: '0.85rem',
                    '&:hover': {
                      backgroundColor: '#320F1D',
                    },
                  }}
                >
                  Register
                </Button>
              </Stack>
            )}
          </Stack>
        </Toolbar>
        <Stack direction="row" justifyContent="flex-start" spacing={0.5} sx={{ display: { xs: 'flex', md: 'none' }, pb: 1, px: 1, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
          {[{ label: 'All', img: ELAURA_LOGO }, ...NAV_CATS].map(({ label, img }) => (
            <Button key={label} size="small" onClick={() => navigate(label === 'All' ? '/' : `/?cat=${label}`)}
              sx={{ color: '#4A192C', fontWeight: 700, fontSize: '0.75rem', textTransform: 'none', whiteSpace: 'nowrap', minWidth: 0,
                border: '1px solid #e8cf9a', borderRadius: '20px', px: 0.8, py: 0.4 }}>
              <Box component="img" src={img} alt={label} sx={{ width: 20, height: 20, borderRadius: '50%', objectFit: 'cover', border: '2px solid #C89B3C', mr: 0.7 }} />
              {label}
            </Button>
          ))}
        </Stack>
      </AppBar>
    </>
  );
};