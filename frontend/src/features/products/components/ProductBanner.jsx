import React, { useState, useEffect } from 'react';
import { Box, Button, IconButton, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { WHATSAPP_NUMBER } from '../../../constants';

// Visual-first slides featuring ELAURA luxury women's bags & signature perfumes
const SLIDES = [
  {
    title: "ELAURA SIGNATURE",
    subtitle: "Luxury Women's Handbags & Long-Lasting Eau de Perfume",
    badge: "NEW COLLECTION",
    buttonText: "Shop Collection",
    image: "/images/products/elaura-tote-noir.jpg",
  },
  {
    title: "BLUSH & CHAMPAGNE BAGS",
    subtitle: "Structured Totes, Crossbody Bags & Evening Clutches",
    badge: "WOMEN'S HANDBAGS",
    buttonText: "Explore Bags",
    image: "/images/products/elaura-crossbody-blush.jpg",
  },
  {
    title: "ROSE OUD & VELVET JASMINE",
    subtitle: "Crafted for Lasting Elegance • 100ml Eau de Perfume",
    badge: "SIGNATURE SCENTS",
    buttonText: "Shop Perfumes",
    image: "/images/products/elaura-perfume-rose-oud.jpg",
  },
  {
    title: "AMBER NOIR & EVENING EDIT",
    subtitle: "Free Delivery on Orders Above Rs. 3,500 • Cash on Delivery",
    badge: "LUXURY BOUTIQUE",
    buttonText: "View Collection",
    image: "/images/products/elaura-perfume-amber-noir.jpg",
  },
];

export const ProductBanner = () => {
  const [current, setCurrent] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum ELAURA! I want to order Women's Bags & Perfumes via Cash on Delivery.`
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
        height: { xs: '320px', sm: '380px', md: '440px' },
        borderRadius: { xs: 0, sm: '12px' },
        overflow: 'hidden',
        backgroundColor: '#F3F4F6',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Background Image */}
      <Box
        component="img"
        key={slide.image}
        src={slide.image}
        alt={slide.title}
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          transition: 'opacity 0.6s ease',
        }}
      />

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
        sx={{
          position: 'relative',
          zIndex: 2,
          px: { xs: 3, sm: 6, md: 8 },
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
            fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3rem' },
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
