import { FormHelperText, Paper, Stack, Typography, useMediaQuery, useTheme, Box } from '@mui/material';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';
import Checkbox from '@mui/material/Checkbox';
import { useDispatch, useSelector } from 'react-redux';
import { selectWishlistItems } from '../../wishlist/WishlistSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { addToCartAsync, selectCartItems } from '../../cart/CartSlice';
import { motion } from 'framer-motion';

export const ProductCard = ({
  id,
  title,
  price,
  thumbnail,
  brand,
  stockQuantity,
  handleAddRemoveFromWishlist,
  isWishlistCard,
  isAdminCard,
}) => {
  const navigate = useNavigate();
  const wishlistItems = useSelector(selectWishlistItems) || [];
  const loggedInUser = useSelector(selectLoggedInUser);
  const cartItems = useSelector(selectCartItems) || [];
  const dispatch = useDispatch();

  const theme = useTheme();
  const is1410 = useMediaQuery(theme.breakpoints.down(1410));
  const is932 = useMediaQuery(theme.breakpoints.down(932));
  const is752 = useMediaQuery(theme.breakpoints.down(752));
  const is500 = useMediaQuery(theme.breakpoints.down(500));
  const is608 = useMediaQuery(theme.breakpoints.down(608));
  const is488 = useMediaQuery(theme.breakpoints.down(488));
  const is408 = useMediaQuery(theme.breakpoints.down(408));

  const isProductAlreadyinWishlist = wishlistItems.some((item) => item.product?._id === id);
  const isProductAlreadyInCart = cartItems.some((item) => item.product?._id === id);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    const data = { user: loggedInUser?._id, product: id };
    dispatch(addToCartAsync(data));
  };

  return (
    <Stack
      component={isAdminCard ? '' : isWishlistCard ? '' : Paper}
      mt={is408 ? 2 : 0}
      elevation={0}
      p={2}
      width={
        is408
          ? 'auto'
          : is488
          ? '200px'
          : is608
          ? '240px'
          : is752
          ? '280px'
          : is932
          ? '240px'
          : is1410
          ? '280px'
          : '300px'
      }
      sx={{
        cursor: 'pointer',
        border: '1px solid #EAE6DF',
        borderRadius: '10px',
        backgroundColor: '#FFFFFF',
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: '#D4AF37',
          boxShadow: '0 8px 24px rgba(11,59,36,0.08)',
          transform: 'translateY(-4px)',
        },
      }}
      onClick={() => navigate(`/product-details/${id}`)}
    >
      {/* Image display */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '6px',
          backgroundColor: '#F7F6F2',
        }}
      >
        <img
          width={'100%'}
          style={{ aspectRatio: '1/1', objectFit: 'cover' }}
          height={'100%'}
          src={thumbnail}
          alt={`${title} - Al-Muruj Lifestyle`}
          loading="lazy"
        />
        {!isAdminCard && (
          <Box sx={{ position: 'absolute', top: 6, right: 6, zIndex: 2 }}>
            <Checkbox
              onClick={(e) => e.stopPropagation()}
              checked={isProductAlreadyinWishlist}
              onChange={(e) => {
                if (!loggedInUser) {
                  navigate('/login');
                  return;
                }
                handleAddRemoveFromWishlist(e, id);
              }}
              icon={<FavoriteBorder sx={{ color: '#0B3B24' }} />}
              checkedIcon={<Favorite sx={{ color: '#D4AF37' }} />}
              sx={{ backgroundColor: 'rgba(255,255,255,0.85)', p: 0.8, borderRadius: '50%' }}
            />
          </Box>
        )}
      </Box>

      {/* Lower section */}
      <Stack flex={2} justifyContent={'space-between'} spacing={1} mt={1.5}>
        <Box>
          <Typography
            variant="body1"
            fontWeight={600}
            color="#1A2520"
            sx={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {brand || 'AL-MURŪJ'}
          </Typography>
        </Box>

        <Stack direction="row" justifyContent={'space-between'} alignItems={'center'} pt={0.5}>
          <Typography variant="body1" fontWeight={700} color="#0B3B24">
            Rs. {price?.toLocaleString()}
          </Typography>

          {!isWishlistCard ? (
            isProductAlreadyInCart ? (
              <Typography variant="caption" fontWeight={600} color="#0B3B24">
                ✓ In Bag
              </Typography>
            ) : (
              !isAdminCard && (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => handleAddToCart(e)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '5px',
                    outline: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: '#0B3B24',
                    color: '#FAF9F6',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                  }}
                >
                  Add To Bag
                </motion.button>
              )
            )
          ) : (
            ''
          )}
        </Stack>

        {stockQuantity <= 10 && stockQuantity > 0 && (
          <FormHelperText sx={{ fontSize: '.75rem', m: 0 }} error>
            {stockQuantity === 1 ? 'Only 1 left in stock' : `Only ${stockQuantity} left!`}
          </FormHelperText>
        )}
      </Stack>
    </Stack>
  );
};
