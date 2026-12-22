import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { Link } from 'react-router-dom';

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
        columnGap: { xs: 1.2, sm: 1.6 },
        userSelect: 'none',
        transition: 'transform 0.2s ease',
        '&:hover': {
          transform: 'scale(1.02)',
        },
      }}
    >
      {/* Minimalist Luxury Monogram Crest for ELAURA */}
      <Box
        sx={{
          width: height,
          height: height,
          borderRadius: '50%',
          border: `1.8px solid ${goldColor}`,
          backgroundColor: light ? 'rgba(255,255,255,0.08)' : '#4A192C',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 2px 8px rgba(74, 25, 44, 0.16)',
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Cinzel', 'Playfair Display', serif",
            fontSize: `${Math.round(height * 0.52)}px`,
            fontWeight: 700,
            color: goldColor,
            lineHeight: 1,
          }}
        >
          E
        </Typography>
      </Box>

      {/* Brand Typography: ELAURA with BAGS & PERFUMES directly underneath */}
      <Stack direction="column" sx={{ lineHeight: 1, justifyContent: 'center' }}>
        <Typography
          sx={{
            fontFamily: "'Cinzel', 'Playfair Display', serif",
            fontSize: { xs: '1.15rem', sm: '1.8rem', md: '2.05rem' },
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
            fontSize: { xs: '0.5rem', sm: '0.58rem', md: '0.64rem' },
            fontWeight: 600,
            letterSpacing: { xs: '0.12rem', sm: '0.28rem' },
            color: goldColor,
            mt: 0.4,
            textTransform: 'uppercase',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          BAGS &amp; PERFUMES
        </Typography>
      </Stack>
    </Box>
  );
};
