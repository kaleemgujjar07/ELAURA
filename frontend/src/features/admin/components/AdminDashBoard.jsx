import {
  Button,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
  Box,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import AddIcon from '@mui/icons-material/Add';
import { selectBrands } from '../../brands/BrandSlice';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { selectCategories } from '../../categories/CategoriesSlice';
import { ProductCard } from '../../products/components/ProductCard';
import {
  deleteProductByIdAsync,
  fetchProductsAsync,
  selectProductIsFilterOpen,
  selectProductTotalResults,
  selectProducts,
  toggleFilters,
  undeleteProductByIdAsync,
} from '../../products/ProductSlice';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ClearIcon from '@mui/icons-material/Clear';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { ITEMS_PER_PAGE } from '../../../constants';

const sortOptions = [
  { name: 'Price: low to high', sort: 'price', order: 'asc' },
  { name: 'Price: high to low', sort: 'price', order: 'desc' },
];

export const AdminDashBoard = () => {
  const [filters, setFilters] = useState({});
  const brands = useSelector(selectBrands) || [];
  const categories = useSelector(selectCategories) || [];
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(1);
  const products = useSelector(selectProducts) || [];
  const dispatch = useDispatch();
  const theme = useTheme();
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const isProductFilterOpen = useSelector(selectProductIsFilterOpen);
  const totalResults = useSelector(selectProductTotalResults) || 0;

  const is600 = useMediaQuery(theme.breakpoints.down(600));
  const is488 = useMediaQuery(theme.breakpoints.down(488));

  useEffect(() => {
    setPage(1);
  }, [totalResults]);

  useEffect(() => {
    const finalFilters = { ...filters };
    finalFilters['pagination'] = { page: page, limit: ITEMS_PER_PAGE };
    finalFilters['sort'] = sort;
    dispatch(fetchProductsAsync(finalFilters));
  }, [filters, sort, page, dispatch]);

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

  const handleProductDelete = (productId) => {
    dispatch(deleteProductByIdAsync(productId));
  };

  const handleProductUnDelete = (productId) => {
    dispatch(undeleteProductByIdAsync(productId));
  };

  const handleFilterClose = () => {
    dispatch(toggleFilters());
  };

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          backgroundColor: 'white',
          height: '100vh',
          padding: '1.5rem',
          overflowY: 'scroll',
          width: is500 ? '100vw' : '26rem',
          zIndex: 1200,
          boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
        }}
        variants={{ show: { left: 0 }, hide: { left: -500 } }}
        initial={'hide'}
        transition={{ ease: 'easeInOut', duration: 0.4, type: 'spring' }}
        animate={isProductFilterOpen ? 'show' : 'hide'}
      >
        <Stack mb={'5rem'}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h5" fontWeight={700} color="#4A192C">
              Admin Filters
            </Typography>
            <IconButton onClick={handleFilterClose}>
              <ClearIcon />
            </IconButton>
          </Stack>

          {/* Category filters */}
          <Accordion defaultExpanded elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
            <AccordionSummary expandIcon={<AddIcon />}>
              <Typography fontWeight={600} color="#4A192C">
                Categories
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 0 }}>
              <FormGroup onChange={handleCategoryFilters}>
                {categories?.map((category) => (
                  <FormControlLabel
                    key={category._id}
                    sx={{ ml: 1 }}
                    control={<Checkbox size="small" />}
                    label={category.name}
                    value={category._id}
                  />
                ))}
              </FormGroup>
            </AccordionDetails>
          </Accordion>

          {/* Brand filters */}
          {brands.length > 0 && (
            <Accordion elevation={0} sx={{ borderBottom: '1px solid #eee' }}>
              <AccordionSummary expandIcon={<AddIcon />}>
                <Typography fontWeight={600} color="#4A192C">
                  Collections / Labels
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ p: 0 }}>
                <FormGroup onChange={handleBrandFilters}>
                  {brands?.map((brand) => (
                    <FormControlLabel
                      key={brand._id}
                      sx={{ ml: 1 }}
                      control={<Checkbox size="small" />}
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

      <Stack px={{ xs: 2, sm: 3, md: 5 }} mt={4} mb={'4rem'} spacing={3}>
        {/* Admin Header */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent={'space-between'}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={2}
        >
          <Box>
            <Typography variant="h4" fontWeight={700} color="#4A192C">
              ELAURA Catalog &amp; Inventory Management
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Add new women&apos;s bags and signature perfumes, or manage existing inventory
            </Typography>
          </Box>

          <Stack direction="row" spacing={2} alignItems="center">
            <Button
              component={Link}
              to="/admin/add-product"
              variant="contained"
              startIcon={<AddCircleOutlineIcon />}
              sx={{
                backgroundColor: '#4A192C',
                fontWeight: 600,
                '&:hover': { backgroundColor: '#320F1D' },
              }}
            >
              Add New Product
            </Button>

            <FormControl size="small" sx={{ minWidth: '160px' }}>
              <InputLabel id="sort-dropdown">Sort</InputLabel>
              <Select
                labelId="sort-dropdown"
                label="Sort"
                onChange={(e) => setSort(e.target.value)}
                value={sort || ''}
              >
                <MenuItem value="">Default</MenuItem>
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
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item key={product._id} xs={6} sm={6} md={4} lg={3} sx={{ display: 'flex' }}>
              <Stack
                sx={{
                  width: '100%', height: '100%',
                  opacity: product.isDeleted ? 0.6 : 1,
                  border: product.isDeleted ? '1px dashed #DB4444' : 'none',
                  borderRadius: '10px',
                }}
              >
                <ProductCard
                  id={product._id}
                  title={product.title}
                  thumbnail={product.thumbnail}
                  brand={product.brand?.name || 'ELAURA'}
                  price={product.price}
                  stockQuantity={product.stockQuantity}
                  isAdminCard={true}
                />
                <Stack
                  direction={'row'}
                  spacing={1}
                  justifyContent={'flex-end'}
                  sx={{ p: 1, mt: 0.5, width: '100%', boxSizing: 'border-box' }}
                >
                  <Button
                    size="small"
                    component={Link}
                    to={`/admin/product-update/${product._id}`}
                    variant="contained"
                    sx={{ backgroundColor: '#4A192C', fontSize: '0.75rem' }}
                  >
                    Edit
                  </Button>
                  {product.isDeleted ? (
                    <Button
                      size="small"
                      onClick={() => handleProductUnDelete(product._id)}
                      color="success"
                      variant="outlined"
                      sx={{ fontSize: '0.75rem' }}
                    >
                      Restore
                    </Button>
                  ) : (
                    <Button
                      size="small"
                      onClick={() => handleProductDelete(product._id)}
                      color="error"
                      variant="outlined"
                      sx={{ fontSize: '0.75rem' }}
                    >
                      Delete
                    </Button>
                  )}
                </Stack>
              </Stack>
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
    </>
  );
};
