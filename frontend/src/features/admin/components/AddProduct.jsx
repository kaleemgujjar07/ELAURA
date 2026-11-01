import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
  addProductAsync,
  resetProductAddStatus,
  selectProductAddStatus,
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

export const AddProduct = () => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      discountPercentage: 0,
      stockQuantity: 20,
    },
  });

  const dispatch = useDispatch();
  const brands = useSelector(selectBrands) || [];
  const categories = useSelector(selectCategories) || [];
  const productAddStatus = useSelector(selectProductAddStatus);
  const navigate = useNavigate();
  const theme = useTheme();
  const is1100 = useMediaQuery(theme.breakpoints.down(1100));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  const [uploadingField, setUploadingField] = useState(null);

  const watchedThumb = watch('thumbnail');
  const watchedImg0 = watch('image0');
  const watchedImg1 = watch('image1');
  const watchedImg2 = watch('image2');
  const watchedImg3 = watch('image3');

  useEffect(() => {
    if (productAddStatus === 'fullfilled') {
      reset();
      toast.success("New Men's Suit product added successfully!");
      navigate('/admin/dashboard');
    } else if (productAddStatus === 'rejected') {
      toast.error('Error adding product, please try again later');
    }
  }, [productAddStatus, navigate, reset]);

  useEffect(() => {
    return () => {
      dispatch(resetProductAddStatus());
    };
  }, [dispatch]);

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
        toast.success('Image uploaded successfully from your device!');
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to upload image. Please check your backend connection.');
    } finally {
      setUploadingField(null);
    }
  };

  const handleAddProduct = (data) => {
    // Collect all valid image URLs
    const rawImages = [data.image0, data.image1, data.image2, data.image3];
    const images = rawImages.filter((img) => Boolean(img && img.trim()));

    // If no extra images provided, fallback to thumbnail as primary image
    if (images.length === 0 && data.thumbnail) {
      images.push(data.thumbnail);
    }

    const newProduct = {
      ...data,
      price: Number(data.price),
      discountPercentage: Number(data.discountPercentage || 0),
      stockQuantity: Number(data.stockQuantity || 0),
      images: images,
    };

    delete newProduct.image0;
    delete newProduct.image1;
    delete newProduct.image2;
    delete newProduct.image3;

    dispatch(addProductAsync(newProduct));
  };

  return (
    <Stack p={'0 16px'} justifyContent={'center'} alignItems={'center'} flexDirection={'row'}>
      <Stack
        width={is1100 ? '100%' : '60rem'}
        rowGap={4}
        mt={is480 ? 3 : 5}
        mb={8}
        component={'form'}
        noValidate
        onSubmit={handleSubmit(handleAddProduct)}
      >
        <Box sx={{ borderBottom: '2px solid #0B3B24', pb: 1.5 }}>
          <Typography variant="h4" fontWeight={700} color="#0B3B24">
            Add New Men's Unstitched Suit / Product
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Upload images directly from your PC or phone, set prices in PKR, and manage unstitched suit fabric inventory.
          </Typography>
        </Box>

        {/* Fields Area */}
        <Stack rowGap={3}>
          <Stack>
            <Typography variant="subtitle1" fontWeight={600} gutterBottom>
              Product Title *
            </Typography>
            <TextField
              placeholder="e.g. AL-MURŪJ Royal Boski Unstitched Men's Suit - 4.5 Meters"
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
                defaultValue={brands.length > 0 ? brands[0]._id : ''}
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
                defaultValue={categories.length > 0 ? categories[0]._id : ''}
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
              Fabric Details & Description *
            </Typography>
            <TextField
              multiline
              rows={4}
              placeholder="Provide fabric meterage (e.g. 4.5m cutting), weave type (Egyptian Giza / Boski / Wash & Wear / Karandi), collar & cuff details, and packaging info."
              {...register('description', { required: 'Description is required' })}
              error={Boolean(errors.description)}
              helperText={errors.description?.message}
            />
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Stack flex={1}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Price (in PKR) *
              </Typography>
              <TextField
                type="number"
                placeholder="4500"
                {...register('price', { required: 'Price is required' })}
                error={Boolean(errors.price)}
                helperText={errors.price?.message}
              />
            </Stack>

            <Stack flex={1}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Discount Percentage (%)
              </Typography>
              <TextField
                type="number"
                placeholder="0"
                {...register('discountPercentage')}
              />
            </Stack>

            <Stack flex={1}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Stock Quantity (Suits Available) *
              </Typography>
              <TextField
                type="number"
                placeholder="20"
                {...register('stockQuantity', { required: 'Stock Quantity is required' })}
                error={Boolean(errors.stockQuantity)}
                helperText={errors.stockQuantity?.message}
              />
            </Stack>
          </Stack>

          {/* Primary Thumbnail Upload */}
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
              📸 Main Thumbnail Image (Displayed on Store Front) *
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Click <strong>"Upload from Device"</strong> to select a photo from your computer/phone, or paste any image URL directly.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
              <TextField
                fullWidth
                size="small"
                placeholder="Image URL or upload from your device below"
                {...register('thumbnail', { required: 'Thumbnail image is required' })}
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
                  py: 1,
                  '&:hover': { backgroundColor: '#062315' },
                }}
              >
                {uploadingField === 'thumbnail' ? 'Uploading...' : 'Upload from Device'}
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'thumbnail')}
                />
              </Button>
            </Stack>

            {/* Live Preview */}
            {watchedThumb && (
              <Box mt={2} display="flex" alignItems="center" gap={2}>
                <Box
                  component="img"
                  src={watchedThumb}
                  alt="Thumbnail Preview"
                  sx={{
                    width: 100,
                    height: 100,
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
                    Thumbnail Preview Loaded
                  </Typography>
                </Stack>
              </Box>
            )}
          </Paper>

          {/* Detailed Suit Photos (Gallery) */}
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
              🧵 Detailed Suit Fabric Photos (Close-ups, Weave, Buttons)
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Add extra photos so customers can inspect the unstitched fabric quality and texture.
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
                      Fabric Photo #{index + 1} {index === 0 ? '(Primary Gallery Photo)' : '(Optional)'}
                    </Typography>

                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                      <TextField
                        fullWidth
                        size="small"
                        placeholder={`Photo #${index + 1} URL or upload from device`}
                        {...register(fieldName)}
                      />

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
                            width: 64,
                            height: 64,
                            objectFit: 'cover',
                            borderRadius: '6px',
                            border: '1px solid #CCC',
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                        <Typography variant="caption" color="green">
                          Image #{index + 1} attached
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
              fontSize: '1rem',
              '&:hover': { backgroundColor: '#062315' },
            }}
          >
            Publish Men's Suit Product
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
