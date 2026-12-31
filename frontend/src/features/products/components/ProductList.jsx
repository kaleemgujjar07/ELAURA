import {
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  Box,
  Chip, Skeleton } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProductsAsync,
  resetProductFetchStatus,
  selectProductFetchStatus,
  selectProductIsFilterOpen,
  selectProductTotalResults,
  selectProducts,
  toggleFilters,
} from '../ProductSlice';
import { ProductCard } from './ProductCard';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import AddIcon from '@mui/icons-material/Add';
import { selectBrands } from '../../brands/BrandSlice';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { selectCategories, fetchAllCategoriesAsync } from '../../categories/CategoriesSlice';
import Pagination from '@mui/material/Pagination';
import { ITEMS_PER_PAGE } from '../../../constants';
import {
  createWishlistItemAsync,
  deleteWishlistItemByIdAsync,
  resetWishlistItemAddStatus,
  resetWishlistItemDeleteStatus,
  selectWishlistItemAddStatus,
  selectWishlistItemDeleteStatus,
  selectWishlistItems,
} from '../../wishlist/WishlistSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { toast } from 'react-toastify';
import { banner1, banner2, banner3, banner4, loadingAnimation } from '../../../assets';
import { resetCartItemAddStatus, selectCartItemAddStatus } from '../../cart/CartSlice';
import { motion } from 'framer-motion';
import { ProductBanner } from './ProductBanner';
import { SLIDE_JEWELLERY, SLIDE_BAGS, SLIDE_WATCHES } from '../../../assets/modelSlides';
import { ELAURA_LOGO } from '../../../assets/elauraLogo';
import ClearIcon from '@mui/icons-material/Clear';
import Lottie from 'lottie-react';
import { useNavigate, useLocation } from 'react-router-dom';

const sortOptions = [
  { name: 'Price: Low to High', sort: 'price', order: 'asc' },
  { name: 'Price: High to Low', sort: 'price', order: 'desc' },
];

const bannerImages = [banner1, banner3, banner2, banner4];

export const ProductList = () => {
  const [filters, setFilters] = useState({});
  const [activeHighlight, setActiveHighlight] = useState('All');
  const highlights = [
    { label: 'All', img: ELAURA_LOGO, match: null },
    { label: 'Bags', img: SLIDE_BAGS, match: ['Handbags & Totes', 'Crossbody & Shoulder Bags', 'Clutches & Evening Bags'] },
    { label: 'Jewellery', img: SLIDE_JEWELLERY, match: ["Women's Jewellery"] },
    { label: 'Watches', img: SLIDE_WATCHES, match: ['Watches', "Men's Accessories"] },
    { label: 'Perfume', img: ELAURA_LOGO, match: ["Women's Eau de Perfume", 'Floral & Oud Perfumes'] },
  ];
  const handleHighlight = (h) => {
    setActiveHighlight(h.label);
    setPage(1);
    if (!h.match) { setFilters({}); }
    else {
      const ids = categories.filter((c) => h.match.includes(c.name)).map((c) => c._id);
      setFilters({ category: ids });
    }
    [350, 900, 1600].forEach((t) => setTimeout(() => {
      const el = document.getElementById('products-section');
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110, behavior: 'instant' });
    }, t));
  };
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState(null);
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const is1200 = useMediaQuery(theme.breakpoints.down(1200));
  const is800 = useMediaQuery(theme.breakpoints.down(800));
  const is700 = useMediaQuery(theme.breakpoints.down(700));
  const is600 = useMediaQuery(theme.breakpoints.down(600));
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const is488 = useMediaQuery(theme.breakpoints.down(488));

  const brands = useSelector(selectBrands) || [];
  const categories = useSelector(selectCategories) || [];
  const products = useSelector(selectProducts) || [];
  // Navbar category link: /?cat=Bags etc.
  useEffect(() => {
    const cat = new URLSearchParams(location.search).get('cat');
    if (!cat || categories.length === 0) return;
    const h = highlights.find((x) => x.label === cat);
    if (h) handleHighlight(h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search, categories.length]);
  const totalResults = useSelector(selectProductTotalResults) || 0;
  const loggedInUser = useSelector(selectLoggedInUser);

  const productFetchStatus = useSelector(selectProductFetchStatus);
  const wishlistItems = useSelector(selectWishlistItems) || [];
  const wishlistItemAddStatus = useSelector(selectWishlistItemAddStatus);
  const wishlistItemDeleteStatus = useSelector(selectWishlistItemDeleteStatus);
  const cartItemAddStatus = useSelector(selectCartItemAddStatus);
  const isProductFilterOpen = useSelector(selectProductIsFilterOpen);

  const dispatch = useDispatch();
  useEffect(() => { dispatch(fetchAllCategoriesAsync()); }, [dispatch]);

  const handleBrandFilters = (e) => {
    const filterSet = new Set(filters.brand);
    if (e.target.checked) {
      filterSet.add(e.target.value);
    } else {
      filterSet.delete(e.target.value);
    }
    setFilters({ ...filters, brand: Array.from(filterSet) });
  };

  const handleCategoryFilters = (e) => {
    const filterSet = new Set(filters.category);
    if (e.target.checked) {
      filterSet.add(e.target.value);
    } else {
      filterSet.delete(e.target.value);
    }
    setFilters({ ...filters, category: Array.from(filterSet) });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    setPage(1);
  }, [totalResults]);

  useEffect(() => {
    const finalFilters = { ...filters };
    finalFilters['pagination'] = { page: page, limit: activeHighlight !== 'All' ? 200 : ITEMS_PER_PAGE };
    finalFilters['sort'] = sort;

    if (!loggedInUser?.isAdmin) {
      finalFilters['user'] = true;
    }

    dispatch(fetchProductsAsync(finalFilters));
  }, [filters, page, sort, dispatch, loggedInUser, activeHighlight]);

  const handleAddRemoveFromWishlist = (e, productId) => {
    if (!loggedInUser) {
      toast.info('Please login to save items to your wishlist');
      navigate('/login');
      return;
    }
    if (e.target.checked) {
      const data = { user: loggedInUser?._id, product: productId };
      dispatch(createWishlistItemAsync(data));
    } else {
      const index = wishlistItems.findIndex((item) => item.product?._id === productId);
      if (index !== -1) {
        dispatch(deleteWishlistItemByIdAsync(wishlistItems[index]._id));
      }
    }
  };

  useEffect(() => {
    if (wishlistItemAddStatus === 'fulfilled') {
      toast.success('Saved to wishlist');
    } else if (wishlistItemAddStatus === 'rejected') {
      toast.error('Error adding to wishlist');
    }
  }, [wishlistItemAddStatus]);

  useEffect(() => {
    if (wishlistItemDeleteStatus === 'fulfilled') {
      toast.success('Removed from wishlist');
    }
  }, [wishlistItemDeleteStatus]);

  useEffect(() => {
    if (cartItemAddStatus === 'fulfilled') {
      toast.success('Product added to bag');
    }
  }, [cartItemAddStatus]);

  useEffect(() => {
    return () => {
      dispatch(resetProductFetchStatus());
      dispatch(resetWishlistItemAddStatus());
      dispatch(resetWishlistItemDeleteStatus());
      dispatch(resetCartItemAddStatus());
    };
  }, [dispatch]);

  const handleFilterClose = () => {
    dispatch(toggleFilters());
  };

  return (
    <>
      {productFetchStatus === 'pending' ? (
        <Box sx={{ maxWidth: '1400px', margin: '0 auto', padding: { xs: '1rem', md: '2rem' } }}>
          <Grid container spacing={2}>
            {Array.from({ length: 8 }).map((_, i) => (
              <Grid item xs={6} sm={4} md={3} key={i}>
                <Skeleton variant="rectangular" sx={{ aspectRatio: '1/1', borderRadius: '6px' }} />
                <Skeleton variant="text" sx={{ mt: 1 }} />
                <Skeleton variant="text" width="60%" />
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : (
        <>
          {/* Side Drawer Filter */}
          <motion.div
            style={{
              position: 'fixed',
              backgroundColor: 'white',
              height: '100vh',
              padding: '1.5rem',
              overflowY: 'scroll',
              width: is500 ? '100%' : '26rem',
              maxWidth: '26rem',
              boxSizing: 'border-box',
              zIndex: 1200,
              boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
            }}
            variants={{ show: { left: 0 }, hide: { left: -500 } }}
            initial={'hide'}
            transition={{ ease: 'easeInOut', duration: 0.4, type: 'spring' }}
            animate={isProductFilterOpen ? 'show' : 'hide'}
          >
            <Stack mb={'5rem'}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h5" fontWeight={700} color="#4A192C">
                  Filter Collection
                </Typography>
                <IconButton onClick={handleFilterClose}>
                  <ClearIcon />
                </IconButton>
              </Stack>

              {/* Category Filters */}
              <Accordion defaultExpanded elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
                <AccordionSummary expandIcon={<AddIcon />}>
                  <Typography fontWeight={600} color="#4A192C">
                    Categories
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 1 }}>
                  <FormGroup onChange={handleCategoryFilters}>
                    {categories?.map((category) => (
                      <FormControlLabel
                        key={category._id}
                        control={<Checkbox size="small" sx={{ color: '#4A192C', '&.Mui-checked': { color: '#4A192C' } }} />}
                        label={category.name}
                        value={category._id}
                      />
                    ))}
                  </FormGroup>
                </AccordionDetails>
              </Accordion>

              {/* Brand Filters */}
              {brands.length > 0 && (
                <Accordion elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
                  <AccordionSummary expandIcon={<AddIcon />}>
                    <Typography fontWeight={600} color="#4A192C">
                      Collections / Lines
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ p: 1 }}>
                    <FormGroup onChange={handleBrandFilters}>
                      {brands?.map((brand) => (
                        <FormControlLabel
                          key={brand._id}
                          control={<Checkbox size="small" sx={{ color: '#4A192C', '&.Mui-checked': { color: '#4A192C' } }} />}
                          label={brand.name}
                          value={brand._id}
                        />
                      ))}
                    </FormGroup>
                  </AccordionDetails>
                </Accordion>
              )}
            </Stack>
          </motion.div>

          <Stack mb={'4rem'}>
            {/* Banner Section - ELAURA Women's Bags & Perfumes */}
            <Box sx={{ width: '100%', mb: { xs: 1, sm: 2 } }}>
              <ProductBanner />
            </Box>

            {/* Instagram-style category highlights */}
            <Stack direction="row" justifyContent="center" spacing={{ xs: 1.5, sm: 5 }} sx={{ py: 2, px: 2, overflowX: 'auto' }}>
              {highlights.map((h) => (
                <Stack key={h.label} alignItems="center" spacing={0.8} onClick={() => handleHighlight(h)}
                  sx={{ cursor: 'pointer', flexShrink: 0, '&:hover .hl-ring': { transform: 'scale(1.06)' } }}>
                  <Box className="hl-ring" sx={{
                    width: { xs: 58, sm: 88 }, height: { xs: 58, sm: 88 }, borderRadius: '50%', padding: '3px',
                    background: activeHighlight === h.label
                      ? 'linear-gradient(45deg,#C89B3C,#8a6420,#f3d48a)'
                      : 'linear-gradient(45deg,#e8cf9a,#C89B3C,#e8cf9a)',
                    transition: 'transform .25s ease',
                    boxShadow: activeHighlight === h.label ? '0 6px 18px rgba(200,155,60,.55)' : '0 3px 10px rgba(0,0,0,.18)',
                  }}>
                    <Box component="img" src={h.img} alt={h.label} sx={{
                      width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover',
                      border: '3px solid #fff', display: 'block',
                    }} />
                  </Box>
                  <Typography sx={{ fontSize: { xs: 13, sm: 15 }, fontWeight: activeHighlight === h.label ? 800 : 600, color: '#23141B' }}>
                    {h.label}
                  </Typography>
                </Stack>
              ))}
            </Stack>

            {/* Main Product Container */}
            <Stack id="products-section" sx={{ scrollMarginTop: '110px' }} px={{ xs: 1.5, sm: 3, md: 5 }} mt={2} spacing={3}>
              {/* Header Title & Sort Bar */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                justifyContent={'space-between'}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                spacing={2}
              >
                <Box>
                  <Typography
                    variant="h4"
                    fontWeight={800}
                    color="#23141B"
                    sx={{ fontSize: { xs: '1.15rem', sm: '1.8rem' }, fontFamily: "'Cinzel', serif" }}
                  >
                    Jewellery, Bags, Watches &amp; Perfumes
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Luxury Accessories for Women &amp; Men • Order Easily on WhatsApp • Easypaisa / Bank Transfer
                  </Typography>
                </Box>

                <Stack direction="row" spacing={2} alignItems="center">
                  <FormControl size="small" sx={{ minWidth: { xs: '140px', sm: '170px' } }}>
                    <InputLabel id="sort-dropdown">Sort By</InputLabel>
                    <Select
                      labelId="sort-dropdown"
                      label="Sort By"
                      onChange={(e) => setSort(e.target.value)}
                      value={sort || ''}
                    >
                      <MenuItem value="">Featured</MenuItem>
                      {sortOptions.map((option) => (
                        <MenuItem key={option.name} value={option}>
                          {option.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Stack>
              </Stack>

              {/* Product Grid */}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }, gap: { xs: 1.5, sm: 3 }, width: '100%', boxSizing: 'border-box' }}>
                {products.map((product) => (
                  <Box key={product._id} sx={{ display: 'flex', minWidth: 0 }}>
                    <ProductCard
                      id={product._id}
                      title={product.title}
                      thumbnail={product.thumbnail}
                      hoverImage={product.images?.[0]}
                      brand={product.brand?.name || 'ELAURA'}
                      price={product.price}
                      stockQuantity={product.stockQuantity}
                      handleAddRemoveFromWishlist={handleAddRemoveFromWishlist}
                    />
                  </Box>
                ))}
              </Box>
              {products.length === 0 && activeHighlight !== 'All' && (
                <Stack alignItems="center" spacing={1} py={6}>
                  <Typography variant="h6" fontWeight={700} color="#4A192C">{activeHighlight} coming soon</Typography>
                  <Typography variant="body2" color="text.secondary">New {activeHighlight.toLowerCase()} are being added. Order or ask on WhatsApp.</Typography>
                </Stack>
              )}

              {/* Pagination */}
              {activeHighlight === 'All' && totalResults > ITEMS_PER_PAGE && (
                <Stack alignItems={'center'} spacing={1} pt={4}>
                  <Pagination
                    page={page}
                    onChange={(e, p) => setPage(p)}
                    count={Math.ceil(totalResults / ITEMS_PER_PAGE)}
                    variant="outlined"
                    shape="rounded"
                    sx={{
                      '& .Mui-selected': {
                        backgroundColor: '#4A192C !important',
                        color: '#FAF7F4',
                      },
                    }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    Showing {(page - 1) * ITEMS_PER_PAGE + 1} to{' '}
                    {page * ITEMS_PER_PAGE > totalResults ? totalResults : page * ITEMS_PER_PAGE} of{' '}
                    {totalResults} products
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Stack>
        </>
      )}
    </>
  );
};
