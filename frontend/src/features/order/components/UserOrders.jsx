import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getOrderByUserIdAsync,
  resetOrderFetchStatus,
  selectOrderFetchStatus,
  selectOrders,
} from '../OrderSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { Button, IconButton, Paper, Stack, Typography, useMediaQuery, useTheme, Box, Chip } from '@mui/material';
import { Link } from 'react-router-dom';
import {
  addToCartAsync,
  resetCartItemAddStatus,
  selectCartItemAddStatus,
  selectCartItems,
} from '../../cart/CartSlice';
import Lottie from 'lottie-react';
import { loadingAnimation, noOrdersAnimation } from '../../../assets';
import { toast } from 'react-toastify';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { STORE_CURRENCY } from '../../../constants';

export const UserOrders = () => {
  const dispatch = useDispatch();
  const loggedInUser = useSelector(selectLoggedInUser);
  const orders = useSelector(selectOrders) || [];
  const cartItems = useSelector(selectCartItems) || [];
  const orderFetchStatus = useSelector(selectOrderFetchStatus);

  const theme = useTheme();
  const is1200 = useMediaQuery(theme.breakpoints.down('1200'));
  const is768 = useMediaQuery(theme.breakpoints.down('768'));
  const is480 = useMediaQuery(theme.breakpoints.down('480'));

  const cartItemAddStatus = useSelector(selectCartItemAddStatus);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (loggedInUser?._id) {
      dispatch(getOrderByUserIdAsync(loggedInUser._id));
    }
  }, [dispatch, loggedInUser]);

  useEffect(() => {
    if (cartItemAddStatus === 'fulfilled') {
      toast.success('Product added to bag');
    }
  }, [cartItemAddStatus]);

  useEffect(() => {
    return () => {
      dispatch(resetOrderFetchStatus());
      dispatch(resetCartItemAddStatus());
    };
  }, [dispatch]);

  const handleAddToCart = (product) => {
    const item = { user: loggedInUser._id, product: product._id, quantity: 1 };
    dispatch(addToCartAsync(item));
  };

  return (
    <Stack justifyContent={'center'} alignItems={'center'} minHeight={'80vh'}>
      {orderFetchStatus === 'pending' ? (
        <Stack
          width={is480 ? 'auto' : '25rem'}
          height={'calc(100vh - 4rem)'}
          justifyContent={'center'}
          alignItems={'center'}
        >
          <Lottie animationData={loadingAnimation} />
        </Stack>
      ) : (
        <Stack width={is1200 ? '94%' : '60rem'} p={{ xs: 2, md: 4 }} mb={'5rem'}>
          {/* Heading */}
          <Stack direction={'row'} spacing={2} alignItems="center">
            <IconButton component={Link} to={'/'} sx={{ color: '#4A192C' }}>
              <ArrowBackIcon fontSize="large" />
            </IconButton>
            <Box>
              <Typography variant="h4" fontWeight={700} color="#4A192C">
                Your Order History
              </Typography>
              <Typography color={'text.secondary'}>
                Track courier shipments, Cash on Delivery status, and order details.
              </Typography>
            </Box>
          </Stack>

          {/* Orders */}
          <Stack mt={4} spacing={3}>
            {orders &&
              orders.map((order) => (
                <Paper
                  key={order._id}
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: '8px',
                    border: '1px solid #EAE6DF',
                    backgroundColor: '#FFFFFF',
                  }}
                >
                  {/* Top Bar */}
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent={'space-between'}
                    spacing={2}
                    sx={{ borderBottom: '1px solid #eee', pb: 2, mb: 2 }}
                  >
                    <Stack direction={'row'} spacing={4} flexWrap={'wrap'}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          ORDER #
                        </Typography>
                        <Typography fontWeight={600} fontSize="0.9rem">
                          {order._id}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          DATE PLACED
                        </Typography>
                        <Typography fontWeight={600} fontSize="0.9rem">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          TOTAL AMOUNT
                        </Typography>
                        <Typography fontWeight={700} color="#4A192C" fontSize="0.95rem">
                          {STORE_CURRENCY} {order.total?.toLocaleString()}
                        </Typography>
                      </Box>
                    </Stack>

                    <Box>
                      <Chip
                        label={order.status || 'Processing'}
                        sx={{
                          backgroundColor: '#FDF6F8',
                          color: '#4A192C',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                        }}
                      />
                    </Box>
                  </Stack>

                  {/* Order items */}
                  <Stack spacing={2}>
                    {order.item?.map((product) => (
                      <Stack
                        key={product._id}
                        direction={'row'}
                        spacing={2}
                        alignItems={'center'}
                        justifyContent={'space-between'}
                      >
                        <Stack direction={'row'} spacing={2} alignItems={'center'}>
                          <Box
                            sx={{
                              width: 60,
                              height: 60,
                              borderRadius: '6px',
                              overflow: 'hidden',
                              border: '1px solid #eee',
                            }}
                          >
                            <img
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              src={product.product?.thumbnail || product.product?.images?.[0]}
                              alt=""
                            />
                          </Box>
                          <Box>
                            <Typography fontWeight={600} fontSize="0.95rem">
                              {product.product?.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Qty: {product.quantity} • {STORE_CURRENCY}{' '}
                              {product.product?.price?.toLocaleString()} each
                            </Typography>
                          </Box>
                        </Stack>

                        <Button
                          size="small"
                          component={Link}
                          to={`/product-details/${product.product?._id}`}
                          variant="outlined"
                          sx={{ borderColor: '#4A192C', color: '#4A192C', fontSize: '0.8rem' }}
                        >
                          View Item
                        </Button>
                      </Stack>
                    ))}
                  </Stack>
                </Paper>
              ))}

            {/* No orders yet */}
            {(!orders || orders.length === 0) && (
              <Stack alignItems={'center'} spacing={2} py={8}>
                <Typography variant="h6" color="#4A192C" fontWeight={600}>
                  No orders placed yet
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Explore our luxury women&apos;s handbags, evening clutches, and signature perfumes.
                </Typography>
                <Button
                  component={Link}
                  to="/"
                  variant="contained"
                  sx={{ backgroundColor: '#4A192C', mt: 2 }}
                >
                  Start Shopping
                </Button>
              </Stack>
            )}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};
