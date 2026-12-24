import { FormHelperText, Stack, TextField, Typography, useMediaQuery, useTheme } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { LoadingButton } from '@mui/lab';
import {
  selectLoggedInUser,
  loginAsync,
  selectLoginStatus,
  selectLoginError,
  clearLoginError,
  resetLoginStatus,
} from '../AuthSlice';
import { toast } from 'react-toastify';
import { MotionConfig, motion } from 'framer-motion';
import { BrandLogo } from '../../../assets/BrandLogo';

export const Login = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectLoginStatus);
  const error = useSelector(selectLoginError);
  const loggedInUser = useSelector(selectLoggedInUser);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // Password managers / autofill can fill the DOM inputs without firing
  // React change events, leaving form state empty. Sync DOM -> form state.
  useEffect(() => {
    const sync = () => {
      if (emailRef.current?.value) setValue('email', emailRef.current.value.trim());
      if (passwordRef.current?.value) setValue('password', passwordRef.current.value);
    };
    const id = setInterval(sync, 400);
    return () => clearInterval(id);
  }, [setValue]);
  const navigate = useNavigate();
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  useEffect(() => {
    if (loggedInUser && loggedInUser?.isVerified) {
      navigate('/');
    } else if (loggedInUser && !loggedInUser?.isVerified) {
      navigate('/verify-otp');
    }
  }, [loggedInUser]);

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);

  useEffect(() => {
    if (status === 'fullfilled' && loggedInUser?.isVerified === true) {
      toast.success(`Welcome back!`);
      reset();
    }
    return () => {
      dispatch(clearLoginError());
      dispatch(resetLoginStatus());
    };
  }, [status]);

  const handleLogin = (data) => {
    const cred = { ...data };
    delete cred.confirmPassword;
    dispatch(loginAsync(cred));
  };

  return (
    <Stack
      width={'100%'}
      minHeight={'100vh'}
      flexDirection={'row'}
      sx={{ backgroundColor: '#FAF7F4' }}
    >
      {!is900 && (
        <Stack
          bgcolor={'#4A192C'}
          flex={1}
          justifyContent={'center'}
          alignItems={'center'}
          p={6}
          sx={{
            backgroundImage:
              'radial-gradient(circle at 20% 30%, rgba(200, 155, 60, 0.18) 0%, transparent 70%)',
          }}
        >
          <Stack spacing={2} alignItems={'center'} textAlign={'center'} maxWidth={'440px'}>
            <BrandLogo height={65} light={true} />
            <Typography variant="body1" color="#C89B3C" sx={{ opacity: 0.95, mt: 1 }}>
              Luxury Women&apos;s Bags &amp; Signature Perfumes
            </Typography>
          </Stack>
        </Stack>
      )}

      <Stack flex={1} justifyContent={'center'} alignItems={'center'} p={3}>
        <Stack alignItems={'center'} mb={3}>
          <BrandLogo height={46} />
          <Typography variant="h5" fontWeight={600} color="#4A192C" mt={2}>
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Sign in to access your orders & account
          </Typography>
        </Stack>

        <Stack
          spacing={2}
          width={'100%'} sx={{ maxWidth: '26rem' }}
          component={'form'}
          noValidate
          onSubmit={handleSubmit(handleLogin)}
        >
          <motion.div whileHover={{ y: -2 }}>
            <TextField
              fullWidth
              size="small"
              type="email"
              autoComplete="email"
              inputRef={emailRef}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: 'Enter a valid email',
                },
              })}
              placeholder="Email Address"
              label="Email Address"
            />
            {errors.email && <FormHelperText error>{errors.email.message}</FormHelperText>}
          </motion.div>

          <motion.div whileHover={{ y: -2 }}>
            <TextField
              type="password"
              size="small"
              fullWidth
              autoComplete="current-password"
              inputRef={passwordRef}
              {...register('password', { required: 'Password is required' })}
              placeholder="Password"
              label="Password"
            />
            {errors.password && <FormHelperText error>{errors.password.message}</FormHelperText>}
          </motion.div>

          {error && (
            <FormHelperText error sx={{ fontSize: '0.85rem', textAlign: 'center' }}>
              {error.message === 'Invalid Credentails'
                ? 'Invalid email or password. Please check and try again.'
                : error.message}
            </FormHelperText>
          )}

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <LoadingButton
              fullWidth
              sx={{
                height: '2.8rem',
                backgroundColor: '#4A192C',
                color: '#FAF7F4',
                fontWeight: 600,
                fontSize: '0.95rem',
                '&:hover': { backgroundColor: '#320F1D' },
              }}
              loading={status === 'pending'}
              type="submit"
              variant="contained"
            >
              Sign In
            </LoadingButton>
          </motion.div>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            pt={1}
          >
            <Typography
              sx={{ textDecoration: 'none', color: 'text.secondary', fontSize: '0.88rem' }}
              to={'/forgot-password'}
              component={Link}
            >
              Forgot password?
            </Typography>

            <Typography
              sx={{ textDecoration: 'none', color: '#4A192C', fontSize: '0.88rem' }}
              to={'/signup'}
              component={Link}
            >
              New here? <strong>Create Account</strong>
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};
