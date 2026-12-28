import {
  Stack,
  TextField,
  Typography,
  Button,
  Grid,
  Container,
  FormControl,
  Radio,
  Paper,
  IconButton,
  Box,
  useTheme,
  useMediaQuery,
  MenuItem,
  Select,
  InputLabel,
  Alert,
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import React, { useEffect, useState } from 'react';
import { Cart } from '../../cart/components/Cart';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { addAddressAsync, selectAddressStatus, selectAddresses } from '../../address/AddressSlice';
import { selectLoggedInUser } from '../../auth/AuthSlice';
import { Link, useNavigate } from 'react-router-dom';
import { createOrderAsync, selectCurrentOrder, selectOrderStatus } from '../../order/OrderSlice';
import { resetCartByUserIdAsync, selectCartItems } from '../../cart/CartSlice';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import {
  SHIPPING,
  TAXES,
  STORE_CURRENCY,
  JAZZCASH_NUMBER,
  JAZZCASH_TITLE,
  EASYPAISA_NUMBER,
  EASYPAISA_TITLE,
  BANK_NAME,
  BANK_TITLE,
  BANK_IBAN,
} from '../../../constants';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const PAKISTANI_CITIES = [
  'Faisalabad',
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Multan',
  'Peshawar',
  'Gujranwala',
  'Sialkot',
  'Quetta',
  'Sargodha',
  'Bahawalpur',
  'Hyderabad',
  'Abbottabad',
  'Other City',
];

export const Checkout = () => {
  const addresses = useSelector(selectAddresses) || [];
  const [selectedAddress, setSelectedAddress] = useState(addresses[0] || null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('COD');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      country: 'Pakistan',
      state: 'Punjab',
      city: 'Faisalabad',
      type: 'Home',
    },
  });
  const dispatch = useDispatch();
  const loggedInUser = useSelector(selectLoggedInUser);
  const addressStatus = useSelector(selectAddressStatus);
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems) || [];
  const orderStatus = useSelector(selectOrderStatus);
  const currentOrder = useSelector(selectCurrentOrder);

  const orderTotal = cartItems.reduce(
    (acc, item) => item.product.price * item.quantity + acc,
    0
  );
  const actualShipping = SHIPPING;

  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddress) {
      setSelectedAddress(addresses[0]);
    }
  }, [addresses, selectedAddress]);

  useEffect(() => {
    if (addressStatus === 'fulfilled') {
      toast.success('Delivery address saved!');
      reset();
    } else if (addressStatus === 'rejected') {
      toast.error('Error saving address');
    }
  }, [addressStatus, reset]);

  useEffect(() => {
    if (currentOrder && currentOrder?._id) {
      dispatch(resetCartByUserIdAsync(loggedInUser?._id));
      navigate(`/order-success/${currentOrder?._id}`);
    }
  }, [currentOrder, dispatch, loggedInUser, navigate]);

  const handleAddAddress = (data) => {
    const address = { ...data, user: loggedInUser._id };
    dispatch(addAddressAsync(address));
  };

  const handleCreateOrder = () => {
    if (!selectedAddress) {
      toast.warn('Please add and select your delivery address first');
      return;
    }
    const order = {
      user: loggedInUser._id,
      item: cartItems,
      address: selectedAddress,
      paymentMode: selectedPaymentMethod,
      total: orderTotal + actualShipping + TAXES,
    };
    dispatch(createOrderAsync(order));
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 3, mb: 8, px: { xs: 2, sm: 3 } }}>
      <Grid container spacing={4} alignItems="flex-start">
        {/* Left Column: Delivery Address & Payment */}
        <Grid item xs={12} md={7} lg={7.5}>
          <Stack spacing={4}>
        <Stack direction="row" spacing={1} alignItems="center">
          <IconButton component={Link} to="/cart" sx={{ color: '#4A192C' }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h5" fontWeight={700} color="#4A192C">
            Delivery &amp; Shipping Address
          </Typography>
        </Stack>

        {/* Existing Addresses Selection */}
        {addresses.length > 0 && (
          <Box>
            <Typography variant="subtitle1" fontWeight={600} mb={1.5}>
              Select Saved Address
            </Typography>
            <Grid container spacing={2}>
              {addresses.map((address, index) => (
                <Grid item xs={12} sm={6} key={address._id || index}>
                  <Paper
                    onClick={() => setSelectedAddress(address)}
                    elevation={0}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      borderRadius: '8px',
                      border:
                        selectedAddress?._id === address._id
                          ? '2px solid #4A192C'
                          : '1px solid #EAE6DF',
                      backgroundColor:
                        selectedAddress?._id === address._id ? '#FDF6F8' : '#FFFFFF',
                    }}
                  >
                    <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                      <Radio
                        checked={selectedAddress?._id === address._id}
                        sx={{ p: 0, color: '#4A192C', '&.Mui-checked': { color: '#4A192C' } }}
                      />
                      <Typography fontWeight={600} fontSize="0.95rem">
                        {address.type || 'Home'}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                      {address.street}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {address.city}, {address.state}, Pakistan
                    </Typography>
                    <Typography variant="body2" fontWeight={600} color="#4A192C" mt={0.5}>
                      📞 {address.phoneNumber}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Add New Address Form */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: '8px',
            border: '1px solid #EAE6DF',
            backgroundColor: '#FFFFFF',
          }}
        >
          <Typography variant="subtitle1" fontWeight={600} color="#4A192C" mb={2}>
            {addresses.length > 0 ? '+ Add New Delivery Address' : 'Enter Your Delivery Address'}
          </Typography>

          <Stack
            component={'form'}
            noValidate
            rowGap={2}
            onSubmit={handleSubmit(handleAddAddress)}
          >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                fullWidth
                size="small"
                label="Full Mobile Number (for Courier & COD)"
                placeholder="03001234567"
                {...register('phoneNumber', {
                  required: 'Mobile number is required for courier delivery',
                })}
                error={Boolean(errors.phoneNumber)}
                helperText={errors.phoneNumber?.message}
              />
              <TextField
                fullWidth
                size="small"
                label="Address Label (e.g. Home / Office)"
                placeholder="Home"
                {...register('type', { required: true })}
              />
            </Stack>

            <TextField
              fullWidth
              size="small"
              label="Complete House / Street / Area Address"
              placeholder="House # 12, Street 4, Sector G-10..."
              {...register('street', { required: 'Street address is required' })}
              error={Boolean(errors.street)}
              helperText={errors.street?.message}
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <FormControl fullWidth size="small">
                <InputLabel id="city-select-label">City</InputLabel>
                <Select
                  labelId="city-select-label"
                  label="City"
                  defaultValue="Faisalabad"
                  {...register('city', { required: 'City is required' })}
                >
                  {PAKISTANI_CITIES.map((c) => (
                    <MenuItem key={c} value={c}>
                      {c}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                fullWidth
                size="small"
                label="Province / Region"
                defaultValue="Punjab"
                {...register('state', { required: true })}
              />

              <TextField
                fullWidth
                size="small"
                label="Country"
                defaultValue="Pakistan"
                {...register('country', { required: true })}
              />
            </Stack>

            <Stack direction="row" justifyContent="flex-end" spacing={1} pt={1}>
              <Button size="small" onClick={() => reset()} sx={{ color: 'text.secondary' }}>
                Reset
              </Button>
              <LoadingButton
                size="small"
                loading={addressStatus === 'pending'}
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: '#4A192C',
                  '&:hover': { backgroundColor: '#320F1D' },
                }}
              >
                Save Address
              </LoadingButton>
            </Stack>
          </Stack>
        </Paper>

        {/* Payment Method Selector */}
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: '8px',
            border: '1px solid #EAE6DF',
            backgroundColor: '#FFFFFF',
          }}
        >
          <Typography variant="subtitle1" fontWeight={600} color="#4A192C" mb={2}>
            Payment Method
          </Typography>

          <Stack spacing={1.5}>
            {/* Cash on Delivery */}
            <Box
              onClick={() => setSelectedPaymentMethod('COD')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                p: 1.5,
                borderRadius: '6px',
                border:
                  selectedPaymentMethod === 'COD' ? '2px solid #4A192C' : '1px solid #EAE6DF',
                backgroundColor: selectedPaymentMethod === 'COD' ? '#FDF6F8' : '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              <Radio
                checked={selectedPaymentMethod === 'COD'}
                value="COD"
                sx={{ p: 0, mr: 1.5, color: '#4A192C', '&.Mui-checked': { color: '#4A192C' } }}
              />
              <Box>
                <Typography fontWeight={600} fontSize="0.95rem">
                  💵 Cash on Delivery (COD) — Recommended
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Pay cash in Pakistani Rupees at your doorstep when receiving the parcel
                </Typography>
              </Box>
            </Box>

            {/* JazzCash / EasyPaisa */}
            <Box
              onClick={() => setSelectedPaymentMethod('JAZZCASH')}
              sx={{
                p: 1.5,
                borderRadius: '6px',
                border:
                  selectedPaymentMethod === 'JAZZCASH' ? '2px solid #4A192C' : '1px solid #EAE6DF',
                backgroundColor: selectedPaymentMethod === 'JAZZCASH' ? '#FDF6F8' : '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              <Stack direction="row" alignItems="center">
                <Radio
                  checked={selectedPaymentMethod === 'JAZZCASH'}
                  value="JAZZCASH"
                  sx={{ p: 0, mr: 1.5, color: '#4A192C', '&.Mui-checked': { color: '#4A192C' } }}
                />
                <Box>
                  <Typography fontWeight={600} fontSize="0.95rem">
                    📱 Easypaisa (Mobile Transfer)
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Send directly from your Easypaisa app
                  </Typography>
                </Box>
              </Stack>

              {selectedPaymentMethod === 'JAZZCASH' && (
                <Box
                  sx={{
                    mt: 1.5,
                    p: 1.5,
                    borderRadius: '6px',
                    backgroundColor: '#FAF7F4',
                    border: '1px solid #DDD',
                  }}
                >
                  <Typography variant="body2" fontWeight={600} color="#4A192C">
                    Easypaisa Account:
                  </Typography>
                  <Typography variant="body2" color="text.primary">
                    • Easypaisa #: <strong>{EASYPAISA_NUMBER}</strong> ({EASYPAISA_TITLE})
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
                    After placing the order, send payment to the number above and share the screenshot on WhatsApp for immediate confirmation.
                  </Typography>
                </Box>
              )}
            </Box>

            {/* Online Transfer / Card */}
            <Box
              onClick={() => setSelectedPaymentMethod('CARD')}
              sx={{
                p: 1.5,
                borderRadius: '6px',
                border:
                  selectedPaymentMethod === 'CARD' ? '2px solid #4A192C' : '1px solid #EAE6DF',
                backgroundColor: selectedPaymentMethod === 'CARD' ? '#FDF6F8' : '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              <Radio
                checked={selectedPaymentMethod === 'CARD'}
                value="CARD"
                sx={{ p: 0, mr: 1.5, color: '#4A192C', '&.Mui-checked': { color: '#4A192C' } }}
              />
              <Box>
                <Typography fontWeight={600} fontSize="0.95rem">
                  🏦 Bank Transfer (Allied Bank)
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Transfer to our Allied Bank account, share screenshot on WhatsApp
                </Typography>
              </Box>
              {selectedPaymentMethod === 'CARD' && (
                <Box sx={{ mt: 1.5, p: 1.5, borderRadius: '6px', backgroundColor: '#FAF7F4', border: '1px solid #DDD', width: '100%' }}>
                  <Typography variant="body2" fontWeight={600} color="#4A192C">Bank Account:</Typography>
                  <Typography variant="body2">• Bank: <strong>{BANK_NAME}</strong></Typography>
                  <Typography variant="body2">• Account Title: <strong>{BANK_TITLE}</strong></Typography>
                  <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>• IBAN: <strong>{BANK_IBAN}</strong></Typography>
                  <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
                    After placing the order, transfer payment and share the screenshot on WhatsApp for immediate confirmation.
                  </Typography>
                </Box>
              )}
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Grid>

    {/* Right Column: Order Summary & Place Order Button */}
    <Grid item xs={12} md={5} lg={4.5}>
      <Stack spacing={2.5} sx={{ position: { md: 'sticky' }, top: { md: '80px' } }}>
        <Typography variant="h5" fontWeight={700} color="#4A192C">
          Order Summary
        </Typography>

        <Cart checkout={true} />

        <LoadingButton
          fullWidth
          loading={orderStatus === 'pending'}
          variant="contained"
          onClick={handleCreateOrder}
          size="large"
          sx={{
            height: '52px',
            backgroundColor: '#4A192C',
            color: '#FAF7F4',
            fontWeight: 700,
            fontSize: '1rem',
            '&:hover': { backgroundColor: '#320F1D' },
          }}
        >
          {selectedPaymentMethod === 'COD'
            ? 'Confirm Cash on Delivery Order'
            : 'Place Order — Pay via ' + (selectedPaymentMethod === 'JAZZCASH' ? 'Easypaisa' : 'Allied Bank')}
        </LoadingButton>

        <Typography variant="caption" color="text.secondary" textAlign="center">
          🔒 Safe &amp; secure order processing • 100% Authentic ELAURA quality
        </Typography>
      </Stack>
    </Grid>
  </Grid>
</Container>
  );
};
