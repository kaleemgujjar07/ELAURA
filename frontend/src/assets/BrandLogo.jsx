import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import { ELAURA_LOGO } from './elauraLogo';

export const BrandLogo = ({ height = 48, light = false }) => {
  const primaryColor = light ? '#FFFFFF' : '#4A192C';
  const goldColor = '#C89B3C';

  return (
    <Box
      component={Link}
      to="/"
      sx={{
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        columnGap: { xs: 0.8, sm: 1.6 },
        userSelect: 'none',
        transition: 'transform 0.2s ease',
        '&:hover': {
          transform: 'scale(1.02)',
        },
      }}
    >
      {/* Official ELAURA BY ELAF circular logo */}
      <Box
        component="img"
        src={ELAURA_LOGO}
        alt="ELAURA BY ELAF — Luxury Accessories"
        sx={{
          width: height,
          height: height,
          borderRadius: '50%',
          objectFit: 'cover',
          flexShrink: 0,
          boxShadow: '0 2px 8px rgba(74, 25, 44, 0.16)',
        }}
      />

      <Stack direction="column" sx={{ lineHeight: 1, justifyContent: 'center' }}>
        <Typography
          sx={{
            fontFamily: "'Cinzel', 'Playfair Display', serif",
            fontSize: { xs: '1.05rem', sm: '1.8rem', md: '2.05rem' },
            fontWeight: 800,
            letterSpacing: { xs: '0.08rem', sm: '0.16rem' },
            color: primaryColor,
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          ELAURA
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: { xs: '0.44rem', sm: '0.58rem', md: '0.64rem' },
            fontWeight: 600,
            letterSpacing: { xs: '0.06rem', sm: '0.28rem' },
            color: goldColor,
            mt: 0.4,
            textTransform: 'uppercase',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          BY ELAF • LUXURY ACCESSORIES
        </Typography>
      </Stack>
    </Box>
  );
};
