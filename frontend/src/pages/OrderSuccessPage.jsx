import { Box, Button, Paper, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { resetCurrentOrder, selectCurrentOrder } from '../features/order/OrderSlice';
import { selectUserInfo } from '../features/user/UserSlice';
import { orderSuccessAnimation } from '../assets';
import Lottie from 'lottie-react';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentOrder = useSelector(selectCurrentOrder);
  const userDetails = useSelector(selectUserInfo);
  const { id } = useParams();

  const theme = useTheme();
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  useEffect(() => {
    if (!currentOrder) {
      navigate('/');
    }
  }, [currentOrder, navigate]);

  return (
    <Stack
      width={'100vw'}
      minHeight={'100vh'}
      justifyContent={'center'}
      alignItems={'center'}
      sx={{ backgroundColor: '#FAF9F6', p: 2 }}
    >
      <Paper
        elevation={0}
        sx={{
          maxWidth: '520px',
          width: '100%',
          p: { xs: 3, sm: 5 },
          textAlign: 'center',
          borderRadius: '12px',
          border: '1px solid #EAE6DF',
          backgroundColor: '#FFFFFF',
        }}
      >
        <Box sx={{ width: '120px', height: '120px', mx: 'auto', mb: 2 }}>
          <Lottie animationData={orderSuccessAnimation} loop={false} />
        </Box>

        <Typography variant="h5" fontWeight={700} color="#0B3B24" gutterBottom>
          Order Confirmed!
        </Typography>

        <Typography variant="body1" color="text.primary" sx={{ mb: 1 }}>
          Thank you, <strong>{userDetails?.name || 'Valued Customer'}</strong>.
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
          Your Cash on Delivery order <strong>#{currentOrder?._id || id}</strong> has been received.
          Our team will verify your order and dispatch via courier within 24 hours.
        </Typography>

        <Stack spacing={1.5}>
          <Button
            component={Link}
            to={'/orders'}
            onClick={() => dispatch(resetCurrentOrder())}
            variant="contained"
            sx={{
              backgroundColor: '#0B3B24',
              py: 1.2,
              fontWeight: 600,
              '&:hover': { backgroundColor: '#062315' },
            }}
          >
            Track Order Status
          </Button>

          <Button
            component={Link}
            to={'/'}
            onClick={() => dispatch(resetCurrentOrder())}
            sx={{ color: '#0B3B24', textTransform: 'none', fontWeight: 600 }}
          >
            ← Continue Shopping
          </Button>
        </Stack>
      </Paper>
    </Stack>
  );
};
