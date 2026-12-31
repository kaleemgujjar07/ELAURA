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
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { WHATSAPP_NUMBER } from '../../../constants';

export const ProductCard = ({
  id,
  title,
  price,
  thumbnail,
  hoverImage,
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

  const handleWhatsAppOrder = (e) => {
    e.stopPropagation();
    const link = `${window.location.origin}/product-details/${id}`;
    const message = `Assalam-o-Alaikum ELAURA! I want to order:\n\n*Product:* ${title}\n*Price:* Rs. ${price?.toLocaleString()}\n*Link:* ${link}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <Stack
      component={isAdminCard ? '' : isWishlistCard ? '' : Paper}
      mt={is408 ? 2 : 0}
      elevation={0}
      p={{ xs: 1, sm: 2 }}
      width={isAdminCard || is752 ? '100%' : is932 ? '240px' : is1410 ? '280px' : '300px'}
      sx={{
        cursor: 'pointer', boxSizing: 'border-box', height: '100%',
        border: '1px solid #EAE6DF',
        borderRadius: '10px',
        backgroundColor: '#FFFFFF',
        transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        '&:hover': {
          borderColor: '#C89B3C',
          boxShadow: '0 18px 40px rgba(74, 25, 44, 0.22)',
          transform: 'translateY(-8px)',
        },
        '&:hover .elaura-card-img': { transform: 'scale(1.14) rotate(1deg)' },
        '&:hover .elaura-card-shine': { transform: 'translateX(220%) skewX(-18deg)' },
        '&:hover .elaura-card-view': { opacity: 1, transform: 'translateY(0)' },
        '&:hover .elaura-card-model': { opacity: 1, transform: 'scale(1.06)' },
      }}
      onClick={() => navigate(`/product-details/${id}`)}
    >
      {/* Image display */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '6px',
          backgroundColor: '#FAF7F4',
        }}
      >
        <img
          className="elaura-card-img"
          width={'100%'}
          style={{ aspectRatio: '1/1', objectFit: 'cover', display: 'block', transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)' }}
          height={'100%'}
          src={thumbnail}
          alt={`${title} - ELAURA`}
          loading="lazy"
        />
{hoverImage && (
          <img className="elaura-card-model" src={hoverImage} alt={`${title} worn by model - ELAURA`} loading="lazy"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0, transform: 'scale(1.12)', transition: 'opacity 0.6s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)' }} />
        )}
        <Box className="elaura-card-shine" sx={{ position: 'absolute', top: 0, bottom: 0, width: '45%', left: '-60%', zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)', transition: 'transform 0.9s ease' }} />
        {!isAdminCard && (
          <Box className="elaura-card-view" sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 1, py: 0.8, textAlign: 'center', color: '#fff', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08rem', background: 'linear-gradient(transparent, rgba(74,25,44,0.85))', opacity: 0, transform: 'translateY(100%)', transition: 'all 0.45s ease', pointerEvents: 'none' }}>VIEW PRODUCT</Box>
        )}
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
              icon={<FavoriteBorder sx={{ color: '#4A192C' }} />}
              checkedIcon={<Favorite sx={{ color: '#C89B3C' }} />}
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
            color="#23141B"
            sx={{
              fontSize: { xs: '0.88rem', sm: '1rem' },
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
            {brand || 'ELAURA'}
          </Typography>
        </Box>

        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent={'space-between'} alignItems={{ xs: 'stretch', sm: 'center' }} spacing={0.8} pt={0.5}>
          <Typography variant="body1" fontWeight={700} color="#4A192C">
            Rs. {price?.toLocaleString()}
          </Typography>

          {!isWishlistCard ? (
            isProductAlreadyInCart ? (
              <Typography variant="caption" fontWeight={600} color="#4A192C">
                ✓ In Bag
              </Typography>
            ) : (
              !isAdminCard && (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => handleAddToCart(e)}
                  style={{
                    padding: '7px 10px', width: '100%', whiteSpace: 'nowrap',
                    borderRadius: '5px',
                    outline: 'none',
                    border: 'none',
                    cursor: 'pointer', boxSizing: 'border-box', height: '100%',
                    backgroundColor: '#4A192C',
                    color: '#FAF7F4',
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

        {!isAdminCard && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleWhatsAppOrder}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              width: '100%',
              padding: '8px 12px',
              borderRadius: '5px',
              outline: 'none',
              border: '1px solid #25D366',
              cursor: 'pointer', boxSizing: 'border-box', height: '100%',
              backgroundColor: 'rgba(37, 211, 102, 0.08)',
              color: '#1B5E20',
              fontSize: '0.78rem', whiteSpace: 'nowrap',
              fontWeight: 700,
            }}
          >
            <WhatsAppIcon sx={{ fontSize: 17, color: '#25D366' }} />
            Order on WhatsApp
          </motion.button>
        )}

        {stockQuantity <= 10 && stockQuantity > 0 && (
          <FormHelperText sx={{ fontSize: '.75rem', m: 0 }} error>
            {stockQuantity === 1 ? 'Only 1 left in stock' : `Only ${stockQuantity} left!`}
          </FormHelperText>
        )}
      </Stack>
    </Stack>
  );
};
