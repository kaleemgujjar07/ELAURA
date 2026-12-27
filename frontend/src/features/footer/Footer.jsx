import { Box, Typography, Stack } from '@mui/material';
import React from 'react';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import CachedOutlinedIcon from '@mui/icons-material/CachedOutlined';
import { Link } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { BrandLogo } from '../../assets/BrandLogo';
import {
  WHATSAPP_NUMBER,
  DISPLAY_PHONE,
  SUPPORT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  TIKTOK_URL,
  LOCATION,
  TAGLINE,
} from '../../constants';

export const Footer = () => {
  const linkStyles = {
    color: '#4B5563',
    fontSize: '0.88rem',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'color 0.2s ease',
    '&:hover': {
      color: '#4A192C',
      fontWeight: 600,
    },
  };

  return (
    <Box sx={{ backgroundColor: '#F9FAFB', color: '#111827', pt: 6, pb: 4, borderTop: '1px solid #E5E7EB' }}>
      {/* 3 Trust Badges */}
      <Box
        sx={{
          borderBottom: '1px solid #E5E7EB',
          pb: 4,
          mb: 5,
          px: { xs: 2, sm: 4, md: 8 },
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 3, sm: 2 }}
          justifyContent="space-around"
          alignItems="center"
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <LocalShippingOutlinedIcon sx={{ color: '#4A192C', fontSize: 32 }} />
            <Box>
              <Typography variant="body2" fontWeight={700} color="#111827">
                Cash on Delivery (COD)
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Free delivery above Rs. 3,500
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.5} alignItems="center">
            <VerifiedUserOutlinedIcon sx={{ color: '#4A192C', fontSize: 32 }} />
            <Box>
              <Typography variant="body2" fontWeight={700} color="#111827">
                100% Authentic Craft &amp; Scents
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Curated luxury bags &amp; long-lasting EDP
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.5} alignItems="center">
            <CachedOutlinedIcon sx={{ color: '#4A192C', fontSize: 32 }} />
            <Box>
              <Typography variant="body2" fontWeight={700} color="#111827">
                Easy 7-Day Exchange
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Hassle-free returns on unused items
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Box>

      {/* Main Footer Content */}
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={4}
        justifyContent="space-between"
        sx={{ px: { xs: 3, sm: 6, md: 8 } }}
      >
        {/* Brand Column */}
        <Stack spacing={2} maxWidth={{ xs: '100%', md: '340px' }}>
          <BrandLogo height={48} light={false} />
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#C89B3C', letterSpacing: '0.05rem' }}>
            {TAGLINE}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
            Curated women&apos;s luxury handbags, evening clutches, and signature Eau de Perfume fragrances designed for timeless elegance.
          </Typography>

          {/* Social Links */}
          <Stack direction="row" spacing={1.5} alignItems="center" pt={1}>
            <Box
              component="a"
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#4A192C',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.2s, background-color 0.2s',
                '&:hover': { backgroundColor: '#1877F2', transform: 'scale(1.1)' },
              }}
              title="ELAURA Facebook"
            >
              <FacebookIcon sx={{ fontSize: 20 }} />
            </Box>

            <Box
              component="a"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#4A192C',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.2s, background-color 0.2s',
                '&:hover': { backgroundColor: '#E4405F', transform: 'scale(1.1)' },
              }}
              title="ELAURA Instagram"
            >
              <InstagramIcon sx={{ fontSize: 20 }} />
            </Box>

            <Box
              component="a"
              href={TIKTOK_URL}
              target="_blank"
              rel="noreferrer"
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#4A192C',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 800,
                textDecoration: 'none',
                transition: 'transform 0.2s, background-color 0.2s',
                '&:hover': { backgroundColor: '#000000', transform: 'scale(1.1)' },
              }}
              title="ELAURA TikTok"
            >
              TT
            </Box>

            <Box
              component="a"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'transform 0.2s, background-color 0.2s',
                '&:hover': { backgroundColor: '#1EBE5D', transform: 'scale(1.1)' },
              }}
              title="Order on WhatsApp"
            >
              <WhatsAppIcon sx={{ fontSize: 20 }} />
            </Box>
          </Stack>
        </Stack>

        {/* Collections */}
        <Stack spacing={1.2}>
          <Typography variant="subtitle2" fontWeight={700} color="#4A192C" textTransform="uppercase">
            Collections
          </Typography>
          <Typography component={Link} to="/?cat=Bags" sx={linkStyles}>
            Handbags &amp; Totes
          </Typography>
          <Typography component={Link} to="/?cat=Bags" sx={linkStyles}>
            Crossbody &amp; Shoulder Bags
          </Typography>
          <Typography component={Link} to="/?cat=Bags" sx={linkStyles}>
            Clutches &amp; Evening Bags
          </Typography>
          <Typography component={Link} to="/?cat=Perfume" sx={linkStyles}>
            Women&apos;s Eau de Perfume
          </Typography>
          <Typography component={Link} to="/?cat=Perfume" sx={linkStyles}>
            Floral &amp; Oud Perfumes
          </Typography>
          <Typography component={Link} to="/?cat=Jewellery" sx={linkStyles}>
            Women&apos;s Jewellery
          </Typography>
          <Typography component={Link} to="/?cat=Watches" sx={linkStyles}>
            Watches
          </Typography>
        </Stack>

        {/* Quick Help */}
        <Stack spacing={1.2}>
          <Typography variant="subtitle2" fontWeight={700} color="#4A192C" textTransform="uppercase">
            Help &amp; Quick Orders
          </Typography>
          <Typography
            component="a"
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            sx={{ ...linkStyles, color: '#25D366', fontWeight: 600 }}
          >
            📲 Instant WhatsApp Order
          </Typography>
          <Typography component={Link} to="/orders" sx={linkStyles}>
            📦 Track My Order
          </Typography>
          <Typography component={Link} to="/cart" sx={linkStyles}>
            🛍️ My Shopping Bag
          </Typography>
          <Typography component={Link} to="/" sx={linkStyles}>
            🚚 Free Delivery Policy
          </Typography>
          <Typography component={Link} to="/" sx={linkStyles}>
            🔄 7-Day Exchange Guarantee
          </Typography>
        </Stack>

        {/* Contact & Orders */}
        <Stack spacing={1.5} maxWidth={{ xs: '100%', md: '300px' }}>
          <Typography variant="subtitle2" fontWeight={700} color="#4A192C" textTransform="uppercase">
            Contact &amp; Orders
          </Typography>
          <Stack direction="row" spacing={1.2} alignItems="center">
            <LocationOnOutlinedIcon sx={{ color: '#4A192C', fontSize: 20 }} />
            <Typography variant="body2" color="text.secondary">
              {LOCATION}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1.2} alignItems="center">
            <EmailOutlinedIcon sx={{ color: '#4A192C', fontSize: 20 }} />
            <Typography
              component="a"
              href={`mailto:${SUPPORT_EMAIL}`}
              sx={{ ...linkStyles, color: 'text.secondary' }}
            >
              {SUPPORT_EMAIL}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1.2} alignItems="center">
            <WhatsAppIcon sx={{ color: '#25D366', fontSize: 20 }} />
            <Typography
              component="a"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              sx={{ color: '#25D366', fontWeight: 700, fontSize: '0.92rem', textDecoration: 'none' }}
            >
              {DISPLAY_PHONE}
            </Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary" sx={{ pt: 0.5 }}>
            🕒 Mon – Sat: 9:00 AM – 10:00 PM
          </Typography>
        </Stack>
      </Stack>

      {/* Local Payment & Delivery Trust Badges Bar (Standard for Pakistani E-Commerce) */}
      <Box
        sx={{
          borderTop: '1px solid #E5E7EB',
          mt: 5,
          pt: 3,
          px: { xs: 2, sm: 6, md: 8 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
          <Typography variant="caption" fontWeight={600} color="text.secondary">
            Payment Options:
          </Typography>
          <Box sx={{ px: 1.2, py: 0.4, bgcolor: '#4A192C', color: '#FFF', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 600 }}>
            Cash on Delivery (COD)
          </Box>
          <Box sx={{ px: 1.2, py: 0.4, bgcolor: '#00A651', color: '#FFF', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 700 }}>
            Easypaisa
          </Box>
          <Box sx={{ px: 1.2, py: 0.4, bgcolor: '#1A2520', color: '#FFF', borderRadius: '4px', fontSize: '0.72rem', fontWeight: 600 }}>
            Allied Bank Transfer
          </Box>
        </Stack>

        <Typography variant="caption" color="text.secondary">
          Fast Delivery via Leopards / Trax / TCS
        </Typography>
      </Box>

      {/* Bottom Copyright */}
      <Box
        sx={{
          borderTop: '1px solid #E5E7EB',
          mt: 5,
          pt: 3,
          textAlign: 'center',
          px: 2,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          &copy; {new Date().getFullYear()} ELAURA. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};
