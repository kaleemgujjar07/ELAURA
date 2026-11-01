import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { Link } from 'react-router-dom';

export const BrandLogo = ({ height = 48, light = false }) => {
  const primaryColor = light ? '#FFFFFF' : '#0B3B24';
  const goldColor = '#C59A27';

  return (
    <Box
      component={Link}
      to="/"
      sx={{
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        columnGap: { xs: 1.2, sm: 1.8 },
        userSelect: 'none',
        transition: 'transform 0.2s ease',
        '&:hover': {
          transform: 'scale(1.02)',
        },
      }}
    >
     
      <Box
        component="img"
        src="/logo-emblem.png"
        alt="AL-MURŪJ Emblem"
        sx={{
          height: height,
          width: 'auto',
          maxHeight: height,
          objectFit: 'contain',
          display: 'block',
          flexShrink: 0,
        }}
      />

      {/* Brand Typography: AL-MURŪJ with LIFE-STYLE directly underneath */}
      <Stack direction="column" sx={{ lineHeight: 1, justifyContent: 'center' }}>
        <Typography
          sx={{
            fontFamily: "'Cinzel', 'Playfair Display', serif",
            fontSize: { xs: '1.45rem', sm: '1.8rem', md: '2.05rem' },
            fontWeight: 800,
            letterSpacing: '0.12rem',
            color: primaryColor,
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          AL-MURŪJ
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: { xs: '0.52rem', sm: '0.62rem', md: '0.68rem' },
            fontWeight: 600,
            letterSpacing: { xs: '0.28rem', sm: '0.38rem' },
            color: goldColor,
            mt: 0.4,
            textTransform: 'uppercase',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          LIFE - STYLE
        </Typography>
      </Stack>
    </Box>
  );
};
