import React, { useEffect } from 'react';
import { CartItem } from './CartItem';
import { Button, Chip, Stack, Typography, useMediaQuery, useTheme, Box } from '@mui/material';
import {
  resetCartItemRemoveStatus,
  selectCartItemRemoveStatus,
  selectCartItems,
} from '../CartSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { SHIPPING, FREE_SHIPPING_THRESHOLD, TAXES, STORE_CURRENCY } from '../../../constants';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

export const Cart = ({ checkout }) => {
  const items = useSelector(selectCartItems) || [];
  const subtotal = items.reduce((acc, item) => item.product.price * item.quantity + acc, 0);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const navigate = useNavigate();
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));

  const actualShipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING;

  const cartItemRemoveStatus = useSelector(selectCartItemRemoveStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (items.length === 0 && !checkout) {
      navigate('/');
    }
  }, [items, checkout, navigate]);

  useEffect(() => {
    if (cartItemRemoveStatus === 'fulfilled') {
      toast.success('Product removed from shopping bag');
    } else if (cartItemRemoveStatus === 'rejected') {
      toast.error('Error removing product from bag');
    }
  }, [cartItemRemoveStatus]);

  useEffect(() => {
    return () => {
      dispatch(resetCartItemRemoveStatus());
    };
  }, [dispatch]);

  if (checkout) {
    return (
      <Stack width="100%" rowGap={2}>
        {/* Cart items */}
        <Stack rowGap={1.5} width="100%">
          {items &&
            items.map((item) => (
              <CartItem
                key={item._id}
                id={item._id}
                title={item.product.title}
                brand={item.product.brand?.name}
                category={item.product.category?.name}
                price={item.product.price}
                quantity={item.quantity}
                thumbnail={item.product.thumbnail}
                stockQuantity={item.product.stockQuantity}
                productId={item.product._id}
              />
            ))}
        </Stack>

        {/* Subtotal */}
        <Stack sx={{ backgroundColor: '#FFFFFF', p: 2.5, borderRadius: '8px', border: '1px solid #EAE6DF', width: '100%' }}>
          <Stack rowGap={1.5} width={'100%'}>
            <Stack direction="row" justifyContent={'space-between'}>
              <Typography color="text.secondary">Subtotal</Typography>
              <Typography fontWeight={600}>
                {STORE_CURRENCY} {subtotal?.toLocaleString()}
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent={'space-between'}>
              <Typography color="text.secondary">Courier Delivery</Typography>
              <Typography fontWeight={600} color={actualShipping === 0 ? 'green' : 'inherit'}>
                {actualShipping === 0 ? 'FREE' : `${STORE_CURRENCY} ${actualShipping}`}
              </Typography>
            </Stack>

            <Box sx={{ borderTop: '1px solid #EAE6DF', my: 0.5 }} />

            <Stack direction="row" justifyContent={'space-between'}>
              <Typography variant="h6" fontWeight={700} color="#0B3B24">
                Total Payable (COD)
              </Typography>
              <Typography variant="h6" fontWeight={700} color="#0B3B24">
                {STORE_CURRENCY} {(subtotal + actualShipping)?.toLocaleString()}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    );
  }

  return (
    <Stack justifyContent={'flex-start'} alignItems={'center'} mb={'5rem'}>
      <Stack
        width={is900 ? '94%' : '52rem'}
        mt={'2rem'}
        paddingLeft={2}
        paddingRight={2}
        rowGap={3}
      >
        <Box sx={{ borderBottom: '1px solid #EAE6DF', pb: 2 }}>
          <Typography variant="h4" fontWeight={700} color="#0B3B24">
            Your Shopping Bag
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} ready for checkout
          </Typography>
        </Box>

        {/* Free Shipping Progress in Pakistan */}
        <Box
          sx={{
            backgroundColor: subtotal >= FREE_SHIPPING_THRESHOLD ? '#EAF5EC' : '#FBF7ED',
            p: 1.5,
            borderRadius: '8px',
            border: '1px solid #EAE6DF',
          }}
        >
          <Typography variant="body2" fontWeight={600} color="#0B3B24">
            {subtotal >= FREE_SHIPPING_THRESHOLD
              ? '🎉 Congratulations! You have unlocked FREE Delivery in Punjab!'
              : `Add Rs. ${(FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString()} more to get FREE Delivery!`}
          </Typography>
        </Box>

        {/* Cart items */}
        <Stack rowGap={2}>
          {items &&
            items.map((item) => (
              <CartItem
                key={item._id}
                id={item._id}
                title={item.product.title}
                brand={item.product.brand?.name}
                category={item.product.category?.name}
                price={item.product.price}
                quantity={item.quantity}
                thumbnail={item.product.thumbnail}
                stockQuantity={item.product.stockQuantity}
                productId={item.product._id}
              />
            ))}
        </Stack>

        {/* Subtotal */}
        <Stack sx={{ backgroundColor: '#FFFFFF', p: 3, borderRadius: '8px', border: '1px solid #EAE6DF' }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent={'space-between'} alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2}>
            <Box>
              <Typography variant="h6" fontWeight={700} color="#0B3B24">
                Subtotal: {STORE_CURRENCY} {subtotal?.toLocaleString()}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Delivery charges calculated at checkout • Cash on Delivery available
              </Typography>
            </Box>

            <Button
              variant="contained"
              component={Link}
              to="/checkout"
              sx={{
                backgroundColor: '#0B3B24',
                color: '#FAF9F6',
                fontWeight: 700,
                px: 4,
                py: 1.2,
                fontSize: '0.95rem',
                '&:hover': { backgroundColor: '#062315' },
              }}
            >
              Proceed to Checkout
            </Button>
          </Stack>
        </Stack>

        {/* Continue shopping */}
        <Stack alignItems={'center'}>
          <Button
            component={Link}
            to={'/'}
            sx={{ color: '#0B3B24', fontWeight: 600, textTransform: 'none' }}
          >
            ← Continue Shopping
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
