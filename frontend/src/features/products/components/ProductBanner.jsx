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
    }, 4000);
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
        height: { xs: 'auto', sm: '480px', md: '580px' }, aspectRatio: { xs: '16/9', sm: 'auto' },
        borderRadius: { xs: 0, sm: '12px' },
        overflow: 'hidden',
        backgroundColor: '#F3F4F6',
        display: 'flex',
        alignItems: { xs: 'flex-end', sm: 'center' },
      }}
    >
      {/* Model showcase video background */}
      <Box component="video" src="https://api.elaurabyelaf.pk/upload/hero-video" autoPlay muted loop playsInline preload="metadata"
        sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: { xs: 'contain', sm: 'cover' }, objectPosition: { xs: 'center', sm: '68% center', md: 'center' } }} />
      {/* Animated background slides (fallback/poster) */}
      {SLIDES.map((s, i) => (
        <Box
          key={s.image}
          component="img"
          src={s.image}
          alt={s.title}
          sx={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            objectFit: { xs: 'contain', sm: 'cover' }, objectPosition: { xs: 'center', sm: '68% center', md: 'center' },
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

      <Button onClick={handleWhatsAppClick} variant="contained" startIcon={<WhatsAppIcon />}
        sx={{position:'absolute', left:{xs:16,md:72}, bottom:{xs:18,md:28}, zIndex:3, backgroundColor:'#25D366', color:'#fff', fontWeight:700, textTransform:'none', borderRadius:'6px', px:2.5, py:1, '&:hover':{backgroundColor:'#1EBE5D'}}}>
        Order on WhatsApp
      </Button>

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
