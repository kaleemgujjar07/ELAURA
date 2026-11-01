import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  clearSelectedProduct,
  fetchProductByIdAsync,
  resetProductUpdateStatus,
  selectProductUpdateStatus,
  selectSelectedProduct,
  updateProductByIdAsync,
} from '../../products/ProductSlice';
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
  Box,
  CircularProgress,
  Paper,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { selectBrands } from '../../brands/BrandSlice';
import { selectCategories } from '../../categories/CategoriesSlice';
import { toast } from 'react-toastify';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { axiosi } from '../../../config/axios';

export const ProductUpdate = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const selectedProduct = useSelector(selectSelectedProduct);
  const brands = useSelector(selectBrands) || [];
  const categories = useSelector(selectCategories) || [];
  const productUpdateStatus = useSelector(selectProductUpdateStatus);
  const navigate = useNavigate();
  const theme = useTheme();
  const is1100 = useMediaQuery(theme.breakpoints.down(1100));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  const [uploadingField, setUploadingField] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (id) {
      dispatch(fetchProductByIdAsync(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (selectedProduct) {
      reset({
        title: selectedProduct.title,
        brand: selectedProduct.brand?._id,
        category: selectedProduct.category?._id,
        description: selectedProduct.description,
        price: selectedProduct.price,
        discountPercentage: selectedProduct.discountPercentage || 0,
        stockQuantity: selectedProduct.stockQuantity,
        thumbnail: selectedProduct.thumbnail,
        image0: selectedProduct.images?.[0] || '',
        image1: selectedProduct.images?.[1] || '',
        image2: selectedProduct.images?.[2] || '',
        image3: selectedProduct.images?.[3] || '',
      });
    }
  }, [selectedProduct, reset]);

  useEffect(() => {
    if (productUpdateStatus === 'fullfilled') {
      toast.success('Product updated successfully!');
      navigate('/admin/dashboard');
    } else if (productUpdateStatus === 'rejected') {
      toast.error('Error updating product, please try again later');
    }
  }, [productUpdateStatus, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearSelectedProduct());
      dispatch(resetProductUpdateStatus());
    };
  }, [dispatch]);

  const watchedThumb = watch('thumbnail');
  const watchedImg0 = watch('image0');
  const watchedImg1 = watch('image1');
  const watchedImg2 = watch('image2');
  const watchedImg3 = watch('image3');

  const handleFileUpload = async (event, fieldName) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      setUploadingField(fieldName);
      const res = await axiosi.post('/upload/single', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data && res.data.url) {
        setValue(fieldName, res.data.url, { shouldValidate: true });
        toast.success('Image uploaded successfully!');
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to upload image. Please check your backend connection.');
    } finally {
      setUploadingField(null);
    }
  };

  const handleProductUpdate = (data) => {
    const rawImages = [data.image0, data.image1, data.image2, data.image3];
    const images = rawImages.filter((img) => Boolean(img && img.trim()));

    if (images.length === 0 && data.thumbnail) {
      images.push(data.thumbnail);
    }

    const productUpdate = {
      ...data,
      _id: selectedProduct._id,
      price: Number(data.price),
      discountPercentage: Number(data.discountPercentage || 0),
      stockQuantity: Number(data.stockQuantity || 0),
      images: images,
    };

    delete productUpdate.image0;
    delete productUpdate.image1;
    delete productUpdate.image2;
    delete productUpdate.image3;

    dispatch(updateProductByIdAsync(productUpdate));
  };

  return (
    <Stack p={'0 16px'} justifyContent={'center'} alignItems={'center'} flexDirection={'row'}>
      {selectedProduct && (
        <Stack
          width={is1100 ? '100%' : '60rem'}
          rowGap={4}
          mt={is480 ? 3 : 5}
          mb={8}
          component={'form'}
          noValidate
          onSubmit={handleSubmit(handleProductUpdate)}
        >
          <Box sx={{ borderBottom: '2px solid #0B3B24', pb: 1.5 }}>
            <Typography variant="h4" fontWeight={700} color="#0B3B24">
              Edit Product / Suit Details
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Update photos, price, stock, and descriptions for {selectedProduct.title}
            </Typography>
          </Box>

          <Stack rowGap={3}>
            <Stack>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Title *
              </Typography>
              <TextField
                {...register('title', { required: 'Title is required' })}
                error={Boolean(errors.title)}
                helperText={errors.title?.message}
              />
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <FormControl fullWidth>
                <InputLabel id="brand-selection">Brand *</InputLabel>
                <Select
                  {...register('brand', { required: 'Brand is required' })}
                  labelId="brand-selection"
                  label="Brand"
                  defaultValue={selectedProduct.brand?._id || ''}
                >
                  {brands.map((brand) => (
                    <MenuItem key={brand._id} value={brand._id}>
                      {brand.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel id="category-selection">Category *</InputLabel>
                <Select
                  {...register('category', { required: 'Category is required' })}
                  labelId="category-selection"
                  label="Category"
                  defaultValue={selectedProduct.category?._id || ''}
                >
                  {categories.map((category) => (
                    <MenuItem key={category._id} value={category._id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>

            <Stack>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Description & Fabric Specifications *
              </Typography>
              <TextField
                multiline
                rows={4}
                {...register('description', { required: 'Description is required' })}
                error={Boolean(errors.description)}
                helperText={errors.description?.message}
              />
            </Stack>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Stack flex={1}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Price (PKR) *
                </Typography>
                <TextField
                  type="number"
                  {...register('price', { required: 'Price is required' })}
                  error={Boolean(errors.price)}
                  helperText={errors.price?.message}
                />
              </Stack>
              <Stack flex={1}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Discount Percentage (%)
                </Typography>
                <TextField type="number" {...register('discountPercentage')} />
              </Stack>
              <Stack flex={1}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Stock Quantity *
                </Typography>
                <TextField
                  type="number"
                  {...register('stockQuantity', { required: 'Stock Quantity is required' })}
                  error={Boolean(errors.stockQuantity)}
                  helperText={errors.stockQuantity?.message}
                />
              </Stack>
            </Stack>

            {/* Thumbnail Upload */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '8px',
                border: '2px dashed #0B3B24',
                backgroundColor: '#F7FAF8',
              }}
            >
              <Typography variant="subtitle1" fontWeight={700} color="#0B3B24" gutterBottom>
                📸 Thumbnail Image (Main Store Card) *
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                <TextField
                  fullWidth
                  size="small"
                  {...register('thumbnail', { required: 'Thumbnail is required' })}
                  error={Boolean(errors.thumbnail)}
                  helperText={errors.thumbnail?.message}
                />

                <Button
                  variant="contained"
                  component="label"
                  startIcon={
                    uploadingField === 'thumbnail' ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <CloudUploadIcon />
                    )
                  }
                  disabled={uploadingField === 'thumbnail'}
                  sx={{
                    backgroundColor: '#0B3B24',
                    whiteSpace: 'nowrap',
                    px: 3,
                    '&:hover': { backgroundColor: '#062315' },
                  }}
                >
                  {uploadingField === 'thumbnail' ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'thumbnail')}
                  />
                </Button>
              </Stack>

              {watchedThumb && (
                <Box mt={2} display="flex" alignItems="center" gap={2}>
                  <Box
                    component="img"
                    src={watchedThumb}
                    alt="Thumbnail Preview"
                    sx={{
                      width: 90,
                      height: 90,
                      objectFit: 'cover',
                      borderRadius: '8px',
                      border: '1px solid #CCC',
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <Stack direction="row" alignItems="center" spacing={0.5} color="green">
                    <CheckCircleOutlineIcon fontSize="small" />
                    <Typography variant="body2" fontWeight={600}>
                      Current Thumbnail
                    </Typography>
                  </Stack>
                </Box>
              )}
            </Paper>

            {/* Product Images Gallery */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '8px',
                border: '1px solid #EAE6DF',
                backgroundColor: '#FFFFFF',
              }}
            >
              <Typography variant="subtitle1" fontWeight={700} color="#0B3B24" gutterBottom>
                Detailed Photos
              </Typography>

              <Stack spacing={2.5}>
                {[0, 1, 2, 3].map((index) => {
                  const fieldName = `image${index}`;
                  const watchedVal =
                    index === 0
                      ? watchedImg0
                      : index === 1
                      ? watchedImg1
                      : index === 2
                      ? watchedImg2
                      : watchedImg3;

                  return (
                    <Box key={fieldName}>
                      <Typography variant="body2" fontWeight={600} mb={0.5}>
                        Photo #{index + 1}
                      </Typography>

                      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                        <TextField fullWidth size="small" {...register(fieldName)} />

                        <Button
                          variant="outlined"
                          component="label"
                          startIcon={
                            uploadingField === fieldName ? (
                              <CircularProgress size={16} color="inherit" />
                            ) : (
                              <CloudUploadIcon />
                            )
                          }
                          disabled={uploadingField === fieldName}
                          sx={{
                            borderColor: '#0B3B24',
                            color: '#0B3B24',
                            whiteSpace: 'nowrap',
                            px: 2.5,
                            '&:hover': {
                              borderColor: '#062315',
                              backgroundColor: '#F4F8F5',
                            },
                          }}
                        >
                          {uploadingField === fieldName ? 'Uploading...' : 'Choose File'}
                          <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={(e) => handleFileUpload(e, fieldName)}
                          />
                        </Button>
                      </Stack>

                      {watchedVal && (
                        <Box mt={1} display="flex" alignItems="center" gap={1.5}>
                          <Box
                            component="img"
                            src={watchedVal}
                            alt={`Preview ${index + 1}`}
                            sx={{
                              width: 60,
                              height: 60,
                              objectFit: 'cover',
                              borderRadius: '6px',
                              border: '1px solid #CCC',
                            }}
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                          <Typography variant="caption" color="green">
                            Attached
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  );
                })}
              </Stack>
            </Paper>
          </Stack>

          {/* Action Area */}
          <Stack direction="row" justifyContent="flex-end" spacing={2} pt={2}>
            <Button
              size="large"
              variant="outlined"
              color="inherit"
              component={Link}
              to="/admin/dashboard"
            >
              Cancel
            </Button>
            <Button
              size="large"
              variant="contained"
              type="submit"
              sx={{
                backgroundColor: '#0B3B24',
                px: 4,
                py: 1.2,
                fontWeight: 700,
                '&:hover': { backgroundColor: '#062315' },
              }}
            >
              Update Product
            </Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};
