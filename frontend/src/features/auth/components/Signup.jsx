import { FormHelperText, Stack, TextField, Typography, Box, useTheme, useMediaQuery } from '@mui/material';
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { LoadingButton } from '@mui/lab';
import {
  selectLoggedInUser,
  signupAsync,
  selectSignupStatus,
  selectSignupError,
  clearSignupError,
  resetSignupStatus,
} from '../AuthSlice';
import { toast } from 'react-toastify';
import { MotionConfig, motion } from 'framer-motion';
import { BrandLogo } from '../../../assets/BrandLogo';

export const Signup = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectSignupStatus);
  const error = useSelector(selectSignupError);
  const loggedInUser = useSelector(selectLoggedInUser);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is480 = useMediaQuery(theme.breakpoints.down(480));

  useEffect(() => {
    if (loggedInUser && !loggedInUser?.isVerified) {
      navigate('/verify-otp');
    } else if (loggedInUser) {
      navigate('/');
    }
  }, [loggedInUser]);

  useEffect(() => {
    if (error) {
      toast.error(error.message);
    }
  }, [error]);

  useEffect(() => {
    if (status === 'fullfilled') {
      toast.success('Account created! Please verify to start shopping.');
      reset();
    }
    return () => {
      dispatch(clearSignupError());
      dispatch(resetSignupStatus());
    };
  }, [status]);

  const handleSignup = (data) => {
    const cred = { ...data };
    delete cred.confirmPassword;
    dispatch(signupAsync(cred));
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
            Create Customer Account
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Join ELAURA for faster checkout &amp; order tracking
          </Typography>
        </Stack>

        <Stack
          spacing={2}
          width={'100%'} sx={{ maxWidth: '26rem' }}
          component={'form'}
          noValidate
          onSubmit={handleSubmit(handleSignup)}
        >
          <MotionConfig whileHover={{ y: -2 }}>
            <motion.div>
              <TextField
                fullWidth
                size="small"
                {...register('name', { required: 'Full Name is required' })}
                placeholder="Full Name"
                label="Full Name"
              />
              {errors.name && <FormHelperText error>{errors.name.message}</FormHelperText>}
            </motion.div>

            <motion.div>
              <TextField
                fullWidth
                size="small"
                {...register('email', {
                  required: 'Email address is required',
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

            <motion.div>
              <TextField
                type="password"
                size="small"
                fullWidth
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Password must be at least 6 characters',
                  },
                })}
                placeholder="Create Password"
                label="Password"
              />
              {errors.password && <FormHelperText error>{errors.password.message}</FormHelperText>}
            </motion.div>

            <motion.div>
              <TextField
                type="password"
                size="small"
                fullWidth
                {...register('confirmPassword', {
                  required: 'Confirm Password is required',
                  validate: (value, formValues) =>
                    value === formValues.password || 'Passwords do not match',
                })}
                placeholder="Confirm Password"
                label="Confirm Password"
              />
              {errors.confirmPassword && (
                <FormHelperText error>{errors.confirmPassword.message}</FormHelperText>
              )}
            </motion.div>
          </MotionConfig>

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <LoadingButton
              sx={{
                height: '2.8rem',
                backgroundColor: '#4A192C',
                color: '#FAF7F4',
                fontWeight: 600,
                fontSize: '0.95rem',
                '&:hover': { backgroundColor: '#320F1D' },
              }}
              fullWidth
              loading={status === 'pending'}
              type="submit"
              variant="contained"
            >
              Create Account
            </LoadingButton>
          </motion.div>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            pt={1}
          >
            <Typography
              sx={{ textDecoration: 'none', color: '#4A192C', fontSize: '0.88rem' }}
              to={'/'}
              component={Link}
            >
              ← Back to Shop
            </Typography>

            <Typography
              sx={{ textDecoration: 'none', color: '#4A192C', fontSize: '0.88rem' }}
              to={'/login'}
              component={Link}
            >
              Already a member? <strong>Login</strong>
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};
