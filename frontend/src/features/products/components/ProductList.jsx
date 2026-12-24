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
  Chip,
} from '@mui/material';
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
import { selectCategories } from '../../categories/CategoriesSlice';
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
import ClearIcon from '@mui/icons-material/Clear';
import Lottie from 'lottie-react';
import { useNavigate } from 'react-router-dom';

const sortOptions = [
  { name: 'Price: Low to High', sort: 'price', order: 'asc' },
  { name: 'Price: High to Low', sort: 'price', order: 'desc' },
];

const bannerImages = [banner1, banner3, banner2, banner4];

export const ProductList = () => {
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState(null);
  const theme = useTheme();
  const navigate = useNavigate();

  const is1200 = useMediaQuery(theme.breakpoints.down(1200));
  const is800 = useMediaQuery(theme.breakpoints.down(800));
  const is700 = useMediaQuery(theme.breakpoints.down(700));
  const is600 = useMediaQuery(theme.breakpoints.down(600));
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const is488 = useMediaQuery(theme.breakpoints.down(488));

  const brands = useSelector(selectBrands) || [];
  const categories = useSelector(selectCategories) || [];
  const products = useSelector(selectProducts) || [];
  const totalResults = useSelector(selectProductTotalResults) || 0;
  const loggedInUser = useSelector(selectLoggedInUser);

  const productFetchStatus = useSelector(selectProductFetchStatus);
  const wishlistItems = useSelector(selectWishlistItems) || [];
  const wishlistItemAddStatus = useSelector(selectWishlistItemAddStatus);
  const wishlistItemDeleteStatus = useSelector(selectWishlistItemDeleteStatus);
  const cartItemAddStatus = useSelector(selectCartItemAddStatus);
  const isProductFilterOpen = useSelector(selectProductIsFilterOpen);

  const dispatch = useDispatch();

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
    finalFilters['pagination'] = { page: page, limit: ITEMS_PER_PAGE };
    finalFilters['sort'] = sort;

    if (!loggedInUser?.isAdmin) {
      finalFilters['user'] = true;
    }

    dispatch(fetchProductsAsync(finalFilters));
  }, [filters, page, sort, dispatch, loggedInUser]);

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
        <Stack
          width={is500 ? '35vh' : '25rem'}
          height={'calc(100vh - 4rem)'}
          justifyContent={'center'}
          marginRight={'auto'}
          marginLeft={'auto'}
        >
          <Lottie animationData={loadingAnimation} />
        </Stack>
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
            <Box sx={{ width: '100%', mb: { xs: 2, sm: 4 } }}>
              <ProductBanner />
            </Box>

            {/* Main Product Container */}
            <Stack id="products-section" px={{ xs: 2, sm: 3, md: 5 }} mt={2} spacing={3}>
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
                    sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem' }, fontFamily: "'Cinzel', serif" }}
                  >
                    Women&apos;s Bags &amp; Signature Perfumes
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Effortless Elegance. Signature Scent. • Handbags, Clutches &amp; Eau de Perfume • Free Delivery Above Rs. 3,500
                  </Typography>
                </Box>

                <Stack direction="row" spacing={2} alignItems="center">
                  <FormControl size="small" sx={{ minWidth: '170px' }}>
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
              <Grid container spacing={3} justifyContent={{ xs: 'center', sm: 'flex-start' }} sx={{ width: '100%', margin: 0, '& > .MuiGrid-item': { paddingLeft: { xs: 0, sm: 3 } } }}>
                {products.map((product) => (
                  <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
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
                  </Grid>
                ))}
              </Grid>

              {/* Pagination */}
              {totalResults > ITEMS_PER_PAGE && (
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
