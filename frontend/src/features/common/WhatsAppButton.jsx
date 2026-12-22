import React from 'react';
import { Box, Tooltip, Zoom } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { WHATSAPP_NUMBER, STORE_NAME } from '../../constants';

export const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Assalam-o-Alaikum ${STORE_NAME}! I want to inquire about Women's Bags & Perfumes / place an order.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <Tooltip title="Chat with us on WhatsApp / Order Directly" placement="left" TransitionComponent={Zoom} arrow>
      <Box
        onClick={handleWhatsAppClick}
        sx={{
          position: 'fixed',
          bottom: { xs: 20, sm: 28 },
          right: { xs: 20, sm: 28 },
          zIndex: 9999,
          width: { xs: 54, sm: 60 },
          height: { xs: 54, sm: 60 },
          borderRadius: '50%',
          backgroundColor: '#25D366',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.45)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'scale(1.1) translateY(-3px)',
            boxShadow: '0 8px 25px rgba(37, 211, 102, 0.65)',
            backgroundColor: '#20BA5A',
          },
          animation: 'pulseGlow 2.5s infinite',
          '@keyframes pulseGlow': {
            '0%': {
              boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.55)',
            },
            '70%': {
              boxShadow: '0 0 0 14px rgba(37, 211, 102, 0)',
            },
            '100%': {
              boxShadow: '0 0 0 0 rgba(37, 211, 102, 0)',
            },
          },
        }}
      >
        <WhatsAppIcon sx={{ fontSize: { xs: '32px', sm: '36px' } }} />
      </Box>
    </Tooltip>
  );
};
