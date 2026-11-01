import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  clearSelectedProduct,
  fetchProductByIdAsync,
  resetProductFetchStatus,
  selectProductFetchStatus,
  selectSelectedProduct,
} from '../ProductSlice';
import {
  Box,
  Checkbox,
  Rating,
  Stack,
  Typography,
  useMediaQuery,
  Button,
  Paper,
  Tooltip,
} from '@mui/material';
import {
  addToCartAsync,
  resetCartItemAddStatus,
  selectCartItemAddStatus,
  selectCartItems,
} from '../../cart/CartSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import {
  fetchReviewsByProductIdAsync,
  resetReviewFetchStatus,
  selectReviewFetchStatus,
  selectReviews,
} from '../../review/ReviewSlice';
import { Reviews } from '../../review/components/Reviews';
import { toast } from 'react-toastify';
import { MotionConfig, motion } from 'framer-motion';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import Favorite from '@mui/icons-material/Favorite';
import { WHATSAPP_NUMBER } from '../../../constants';
import {
  createWishlistItemAsync,
  deleteWishlistItemByIdAsync,
  resetWishlistItemAddStatus,
  resetWishlistItemDeleteStatus,
  selectWishlistItemAddStatus,
  selectWishlistItemDeleteStatus,
  selectWishlistItems,
} from '../../wishlist/WishlistSlice';
import { useTheme } from '@mui/material';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import SwipeableViews from 'react-swipeable-views';
import { autoPlay } from 'react-swipeable-views-utils';
import MobileStepper from '@mui/material/MobileStepper';
import Lottie from 'lottie-react';
import { loadingAnimation } from '../../../assets';

const SIZES = ['Unstitched Suit (4 Metres)'];
const COLORS = ['#0B3B24', '#1A2520', '#C5A059', '#3D2314', '#2C3E50'];
const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

export const ProductDetails = () => {
  const { id } = useParams();
  const product = useSelector(selectSelectedProduct);
  const loggedInUser = useSelector(selectLoggedInUser);
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems) || [];
  const cartItemAddStatus = useSelector(selectCartItemAddStatus);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('Unstitched Suit (4 Metres)');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const reviews = useSelector(selectReviews) || [];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const theme = useTheme();
  const is1420 = useMediaQuery(theme.breakpoints.down(1420));
  const is990 = useMediaQuery(theme.breakpoints.down(990));
  const is840 = useMediaQuery(theme.breakpoints.down(840));
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const is480 = useMediaQuery(theme.breakpoints.down(480));
  const is387 = useMediaQuery(theme.breakpoints.down(387));
  const is340 = useMediaQuery(theme.breakpoints.down(340));

  const wishlistItems = useSelector(selectWishlistItems) || [];
  const isProductAlreadyInCart = cartItems.some((item) => item.product?._id === id);
  const isProductAlreadyinWishlist = wishlistItems.some((item) => item.product?._id === id);

  const productFetchStatus = useSelector(selectProductFetchStatus);
  const reviewFetchStatus = useSelector(selectReviewFetchStatus);

  const totalReviewRating = reviews.reduce((acc, review) => acc + review.rating, 0);
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 ? parseInt(Math.ceil(totalReviewRating / totalReviews)) : 5;

  const wishlistItemAddStatus = useSelector(selectWishlistItemAddStatus);
  const wishlistItemDeleteStatus = useSelector(selectWishlistItemDeleteStatus);

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductByIdAsync(id));
      dispatch(fetchReviewsByProductIdAsync(id));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (product?.title) {
      document.title = `${product.title} | AL-MURŪJ`;
    }
  }, [product]);

  useEffect(() => {
    if (cartItemAddStatus === 'fulfilled') {
      toast.success('Added to your shopping bag');
    } else if (cartItemAddStatus === 'rejected') {
      toast.error('Error adding to bag. Please try again.');
    }
  }, [cartItemAddStatus]);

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
    return () => {
      dispatch(clearSelectedProduct());
      dispatch(resetProductFetchStatus());
      dispatch(resetReviewFetchStatus());
      dispatch(resetWishlistItemDeleteStatus());
      dispatch(resetWishlistItemAddStatus());
      dispatch(resetCartItemAddStatus());
    };
  }, [dispatch]);

  const handleAddToCart = () => {
    if (!loggedInUser) {
      toast.info('Please sign in or create an account to proceed with your order');
      navigate('/login');
      return;
    }
    const item = { user: loggedInUser._id, product: id, quantity };
    dispatch(addToCartAsync(item));
    setQuantity(1);
  };

  const handleWhatsAppOrder = () => {
    const message = `Assalam-o-Alaikum AL-MURŪJ! I want to order:\n\n*Product:* ${
      product?.title
    }\n*Price:* Rs. ${product?.price?.toLocaleString()}\n*Size/Fabric:* ${selectedSize}\n*Link:* ${
      window.location.href
    }`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleDecreaseQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncreaseQty = () => {
    if (quantity < 20 && quantity < (product?.stockQuantity || 10)) {
      setQuantity(quantity + 1);
    }
  };

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  const handleAddRemoveFromWishlist = (e) => {
    if (!loggedInUser) {
      toast.info('Please sign in to save items to your wishlist');
      navigate('/login');
      return;
    }
    if (e.target.checked) {
      const data = { user: loggedInUser?._id, product: id };
      dispatch(createWishlistItemAsync(data));
    } else {
      const index = wishlistItems.findIndex((item) => item.product?._id === id);
      if (index !== -1) {
        dispatch(deleteWishlistItemByIdAsync(wishlistItems[index]._id));
      }
    }
  };

  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = product?.images?.length || 0;

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleStepChange = (step) => setActiveStep(step);

  return (
    <>
      {!(productFetchStatus === 'rejected' && reviewFetchStatus === 'rejected') && (
        <Stack sx={{ justifyContent: 'center', alignItems: 'center', mb: '4rem' }}>
          {(productFetchStatus || reviewFetchStatus) === 'pending' ? (
            <Stack
              width={is500 ? '35vh' : '25rem'}
              height={'calc(100vh - 4rem)'}
              justifyContent={'center'}
              alignItems={'center'}
            >
              <Lottie animationData={loadingAnimation} />
            </Stack>
          ) : (
            <Stack width={'100%'} maxWidth={'1200px'} px={{ xs: 2, sm: 3, md: 4 }}>
              {/* Product details section */}
              <Stack
                rowGap={4}
                mt={{ xs: 2, md: 4 }}
                mb={5}
                flexDirection={{ xs: 'column', md: 'row' }}
                columnGap={{ xs: '2rem', md: '4rem' }}
                alignItems={'flex-start'}
              >
                {/* Left: Product Images */}
                <Stack
                  flex={1.2}
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  width={'100%'}
                >
                  {/* Thumbnails list */}
                  {!is1420 && product?.images?.length > 1 && (
                    <Stack spacing={1.5} sx={{ maxHeight: '520px', overflowY: 'auto' }}>
                      {product.images.map((image, index) => (
                        <Box
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          sx={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '6px',
                            border:
                              selectedImageIndex === index
                                ? '2px solid #0B3B24'
                                : '1px solid #EAE6DF',
                            overflow: 'hidden',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          <img
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            src={image}
                            alt={`${product.title} ${index + 1}`}
                          />
                        </Box>
                      ))}
                    </Stack>
                  )}

                  {/* Main Large Image */}
                  <Box
                    sx={{
                      flex: 1,
                      backgroundColor: '#FFFFFF',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: '1px solid #EAE6DF',
                    }}
                  >
                    {is1420 ? (
                      <Box>
                        <AutoPlaySwipeableViews
                          axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                          index={activeStep}
                          onChangeIndex={handleStepChange}
                          enableMouseEvents
                        >
                          {product?.images?.map((image, index) => (
                            <Box key={index} sx={{ width: '100%', aspectRatio: '1/1' }}>
                              <img
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                src={image}
                                alt={product?.title}
                              />
                            </Box>
                          ))}
                        </AutoPlaySwipeableViews>
                        {maxSteps > 1 && (
                          <MobileStepper
                            steps={maxSteps}
                            position="static"
                            activeStep={activeStep}
                            nextButton={
                              <Button
                                size="small"
                                onClick={handleNext}
                                disabled={activeStep === maxSteps - 1}
                              >
                                Next <KeyboardArrowRight />
                              </Button>
                            }
                            backButton={
                              <Button
                                size="small"
                                onClick={handleBack}
                                disabled={activeStep === 0}
                              >
                                <KeyboardArrowLeft /> Back
                              </Button>
                            }
                          />
                        )}
                      </Box>
                    ) : (
                      <img
                        style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
                        src={product?.images?.[selectedImageIndex] || product?.thumbnail}
                        alt={product?.title}
                      />
                    )}
                  </Box>
                </Stack>

                {/* Right: Info, Price, Actions */}
                <Stack flex={1} spacing={2.5} width={'100%'}>
                  {/* Brand & Title */}
                  {/* Category & Title */}
                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#D4AF37',
                        fontWeight: 700,
                        letterSpacing: '0.15rem',
                        textTransform: 'uppercase',
                      }}
                    >
                      MEN'S UNSTITCHED FABRIC
                    </Typography>
                    <Typography
                      variant="h4"
                      fontWeight={700}
                      color="#1A2520"
                      sx={{ fontSize: { xs: '1.5rem', sm: '1.9rem' }, mt: 0.5 }}
                    >
                      {product?.title}
                    </Typography>
                  </Box>

                  {/* Rating & Stock Status */}
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    {totalReviews > 0 ? (
                      <>
                        <Rating value={averageRating} readOnly size="small" />
                        <Typography variant="body2" color="text.secondary">
                          ({totalReviews} {totalReviews === 1 ? 'Review' : 'Reviews'})
                        </Typography>
                      </>
                    ) : (
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#C59A27',
                          fontWeight: 700,
                          letterSpacing: '0.04rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                        }}
                      >
                        ★ 100% Guaranteed Fabric Fall
                      </Typography>
                    )}
                    <Typography
                      variant="caption"
                      sx={{
                        backgroundColor:
                          product?.stockQuantity > 0
                            ? 'rgba(11, 59, 36, 0.1)'
                            : 'rgba(219, 68, 68, 0.1)',
                        color: product?.stockQuantity > 0 ? '#0B3B24' : '#DB4444',
                        px: 1.2,
                        py: 0.4,
                        borderRadius: '4px',
                        fontWeight: 600,
                      }}
                    >
                      {product?.stockQuantity > 0 ? 'In Stock (Ready to Dispatch)' : 'Out of Stock'}
                    </Typography>
                  </Stack>

                  {/* Price */}
                  <Box sx={{ borderBottom: '1px solid #EAE6DF', pb: 2 }}>
                    <Typography
                      variant="h4"
                      fontWeight={700}
                      color="#0B3B24"
                      sx={{ fontSize: { xs: '1.7rem', sm: '2.1rem' } }}
                    >
                      Rs. {product?.price?.toLocaleString()}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Inclusive of all taxes • Cash on Delivery available
                    </Typography>
                  </Box>

                  {/* Description */}
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {product?.description}
                  </Typography>

                  {/* Size / Cutting Options */}
                  <Box>
                    <Typography variant="body2" fontWeight={600} mb={1}>
                      Size / Cut:
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {SIZES.map((size) => (
                        <Box
                          key={size}
                          onClick={() => handleSizeSelect(size)}
                          sx={{
                            px: 1.8,
                            py: 0.8,
                            borderRadius: '6px',
                            border: selectedSize === size ? '2px solid #0B3B24' : '1px solid #CCC',
                            backgroundColor: selectedSize === size ? '#0B3B24' : '#FAF9F6',
                            color: selectedSize === size ? '#FAF9F6' : '#1A2520',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {size}
                        </Box>
                      ))}
                    </Stack>
                  </Box>

                  {/* Quantity & Action Buttons */}
                  {!loggedInUser?.isAdmin && (
                    <Stack spacing={2} pt={1}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        {/* Quantity Counter */}
                        <Stack
                          direction="row"
                          alignItems="center"
                          sx={{
                            border: '1px solid #0B3B24',
                            borderRadius: '6px',
                            overflow: 'hidden',
                          }}
                        >
                          <Button
                            onClick={handleDecreaseQty}
                            sx={{ minWidth: 36, px: 1.5, color: '#0B3B24', fontWeight: 700 }}
                          >
                            -
                          </Button>
                          <Typography sx={{ px: 2, fontWeight: 600 }}>{quantity}</Typography>
                          <Button
                            onClick={handleIncreaseQty}
                            sx={{ minWidth: 36, px: 1.5, color: '#0B3B24', fontWeight: 700 }}
                          >
                            +
                          </Button>
                        </Stack>

                        {/* Add to Bag Button */}
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={isProductAlreadyInCart ? () => navigate('/cart') : handleAddToCart}
                          sx={{
                            height: '46px',
                            backgroundColor: '#0B3B24',
                            color: '#FAF9F6',
                            fontWeight: 700,
                            fontSize: '0.95rem',
                            '&:hover': { backgroundColor: '#062315' },
                          }}
                        >
                          {isProductAlreadyInCart ? '✓ View in Bag' : 'Add to Shopping Bag'}
                        </Button>

                        {/* Wishlist Heart */}
                        <Box
                          sx={{
                            border: '1px solid #EAE6DF',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          <Checkbox
                            checked={isProductAlreadyinWishlist}
                            onChange={handleAddRemoveFromWishlist}
                            icon={<FavoriteBorder sx={{ color: '#0B3B24' }} />}
                            checkedIcon={<Favorite sx={{ color: '#D4AF37' }} />}
                          />
                        </Box>
                      </Stack>

                      {/* Instant WhatsApp Order Button (Essential in Pakistan) */}
                      <Button
                        fullWidth
                        variant="outlined"
                        startIcon={<WhatsAppIcon sx={{ color: '#25D366' }} />}
                        onClick={handleWhatsAppOrder}
                        sx={{
                          height: '44px',
                          borderColor: '#25D366',
                          color: '#0B3B24',
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          backgroundColor: 'rgba(37, 211, 102, 0.05)',
                          '&:hover': {
                            borderColor: '#25D366',
                            backgroundColor: 'rgba(37, 211, 102, 0.12)',
                          },
                        }}
                      >
                        Order via WhatsApp (Instant Confirmation)
                      </Button>
                    </Stack>
                  )}

                  {/* Trust Highlights */}
                  <Stack
                    sx={{
                      backgroundColor: '#F7F6F2',
                      borderRadius: '8px',
                      p: 2,
                      spacing: 1.5,
                      border: '1px solid #EAE6DF',
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <LocalShippingOutlinedIcon sx={{ color: '#0B3B24', fontSize: 22 }} />
                      <Typography variant="caption" color="#1A2520">
                        <strong>Free Delivery:</strong> Cash on Delivery (COD) available at your doorstep
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1.5} alignItems="center" mt={1}>
                      <CachedOutlinedIcon sx={{ color: '#0B3B24', fontSize: 22 }} />
                      <Typography variant="caption" color="#1A2520">
                        <strong>Quality Guaranteed:</strong> 100% genuine premium fabric fall • 7-day exchange
                      </Typography>
                    </Stack>
                  </Stack>
                </Stack>
              </Stack>

              {/* Product Reviews */}
              <Reviews productId={id} averageRating={averageRating} />
            </Stack>
          )}
        </Stack>
      )}
    </>
  );
};
