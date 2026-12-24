import React, { useState, useEffect } from 'react';
import { Box, Button, IconButton, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { WHATSAPP_NUMBER } from '../../../constants';
import { SLIDE_JEWELLERY, SLIDE_BAGS, SLIDE_WATCHES } from '../../../assets/modelSlides';

// Three animated showcase slides using the owner's real product photos
const SLIDES = [
  {
    title: "ELAURA JEWELLERY",
    subtitle: "Pearl Earrings, Rings & Necklace Sets — From Rs. 350",
    badge: "NEW JEWELLERY",
    buttonText: "Shop Jewellery",
    image: SLIDE_JEWELLERY,
  },
  {
    title: "ELAURA BAGS",
    subtitle: "Elegant Totes & Handbags for Every Day",
    badge: "WOMEN'S BAGS",
    buttonText: "Explore Bags",
    image: SLIDE_BAGS,
  },
  {
    title: "ELAURA WATCHES",
    subtitle: "Premium Watches for Men & Women — Coming Soon",
    badge: "LUXURY WATCHES",
    buttonText: "Explore Collection",
    image: SLIDE_WATCHES,
  },
];

export const ProductBanner = () => {
  const [current, setCurrent] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 4333);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum ELAURA! I want to order from your collection.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  const scrollToProducts = () => {
    const el = document.getElementById('products-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: '500px', sm: '540px', md: '580px' },
        borderRadius: { xs: 0, sm: '12px' },
        overflow: 'hidden',
        backgroundColor: '#F3F4F6',
        display: 'flex',
        alignItems: { xs: 'flex-end', sm: 'center' },
      }}
    >
      {/* Model showcase video background */}
      <Box component="video" src="https://api.elaurabyelaf.pk/upload/hero-video" autoPlay muted loop playsInline preload="auto"
        sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: { xs: '74% center', sm: '68% center', md: 'center' } }} />
      {/* Animated background slides (fallback/poster) */}
      {SLIDES.map((s, i) => (
        <Box
          key={s.image}
          component="img"
          src={s.image}
          alt={s.title}
          sx={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: { xs: '74% center', sm: '68% center', md: 'center' },
            opacity: 0,
            transition: 'opacity 1.2s ease',
            animation: current === i ? 'elauraKenBurns 6s ease-out forwards' : 'none',
            '@keyframes elauraKenBurns': {
              '0%': { transform: 'scale(1) translateX(0)' },
              '100%': { transform: 'scale(1.08) translateX(-1%)' },
            },
          }}
        />
      ))}

      {/* Clean Subtle Gradient Overlay for Text Readability */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: {
            xs: 'linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.3) 100%)',
            md: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 65%, transparent 100%)',
          },
          zIndex: 1,
        }}
      />

      {/* Simple, Punchy Content */}
      <Stack
        key={current}
        sx={{
          position: 'relative',
          zIndex: 2,
          animation: 'elauraSlideUp 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
          '@keyframes elauraSlideUp': {
            '0%': { opacity: 0, transform: 'translateY(36px)' },
            '100%': { opacity: 1, transform: 'translateY(0)' },
          },
          px: { xs: 2.5, sm: 6, md: 8 }, py: { xs: 4, md: 0 },
          maxWidth: { xs: '100%', sm: '580px' },
          color: '#FFFFFF',
        }}
        spacing={1.5}
      >
        {/* Category Badge */}
        <Box
          sx={{
            display: 'inline-block',
            backgroundColor: '#C89B3C',
            color: '#1E1418',
            px: 1.5,
            py: 0.4,
            borderRadius: '4px',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.1rem',
            width: 'fit-content',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {slide.badge}
        </Box>

        {/* Big Bold Title */}
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            fontSize: { xs: '1.65rem', sm: '2.5rem', md: '3rem' },
            fontFamily: "'Cinzel', 'Playfair Display', serif",
            color: '#FFFFFF',
            letterSpacing: '0.04rem',
            lineHeight: 1.15,
            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
          }}
        >
          {slide.title}
        </Typography>

        {/* Short, Easy Subtitle */}
        <Typography
          sx={{
            fontSize: { xs: '0.92rem', sm: '1.1rem' },
            color: '#F3F4F6',
            fontWeight: 400,
          }}
        >
          {slide.subtitle}
        </Typography>

        {/* Action Buttons */}
        <Stack direction="row" spacing={1.5} pt={1} flexWrap="wrap" useFlexGap>
          <Button
            onClick={scrollToProducts}
            variant="contained"
            size="medium"
            sx={{
              backgroundColor: '#FFFFFF',
              color: '#111827',
              fontWeight: 700,
              fontSize: '0.9rem',
              px: 3,
              py: 1,
              borderRadius: '6px',
              textTransform: 'none',
              boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
              '&:hover': {
                backgroundColor: '#F3F4F6',
                color: '#000000',
              },
            }}
          >
            {slide.buttonText} ↓
          </Button>

          <Button
            onClick={handleWhatsAppClick}
            variant="contained"
            size="medium"
            startIcon={<WhatsAppIcon />}
            sx={{
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              fontWeight: 600,
              fontSize: '0.9rem',
              px: 2.5,
              py: 1,
              borderRadius: '6px',
              textTransform: 'none',
              '&:hover': {
                backgroundColor: '#1EBE5D',
              },
            }}
          >
            Order on WhatsApp
          </Button>
        </Stack>
      </Stack>

      {/* Prev / Next Controls */}
      <IconButton
        onClick={() => setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
        sx={{
          position: 'absolute',
          left: 12,
          display: { xs: 'none', sm: 'inline-flex' },
          zIndex: 3,
          backgroundColor: 'rgba(255,255,255,0.25)',
          color: '#FFFFFF',
          backdropFilter: 'blur(4px)',
          '&:hover': { backgroundColor: 'rgba(255,255,255,0.4)' },
        }}
      >
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>

      <IconButton
        onClick={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
        sx={{
          position: 'absolute',
          right: 12,
          display: { xs: 'none', sm: 'inline-flex' },
          zIndex: 3,
          backgroundColor: 'rgba(255,255,255,0.25)',
          color: '#FFFFFF',
          backdropFilter: 'blur(4px)',
          '&:hover': { backgroundColor: 'rgba(255,255,255,0.4)' },
        }}
      >
        <ArrowForwardIosIcon fontSize="small" />
      </IconButton>

      {/* Dots */}
      <Stack
        direction="row"
        spacing={1}
        sx={{
          position: 'absolute',
          bottom: 12,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 3,
        }}
      >
        {SLIDES.map((_, i) => (
          <Box
            key={i}
            onClick={() => setCurrent(i)}
            sx={{
              width: current === i ? 24 : 8,
              height: 8,
              borderRadius: '4px',
              backgroundColor: current === i ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        ))}
      </Stack>
    </Box>
  );
};
