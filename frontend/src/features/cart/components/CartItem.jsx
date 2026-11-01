import { Button, IconButton, Paper, Stack, Typography, useMediaQuery, useTheme, Box } from '@mui/material';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useDispatch } from 'react-redux';
import { deleteCartItemByIdAsync, updateCartItemByIdAsync } from '../CartSlice';
import { Link } from 'react-router-dom';
import { STORE_CURRENCY } from '../../../constants';

export const CartItem = ({
  id,
  thumbnail,
  title,
  category,
  brand,
  price,
  quantity,
  stockQuantity,
  productId,
}) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const is552 = useMediaQuery(theme.breakpoints.down(552));

  const handleAddQty = () => {
    const update = { _id: id, quantity: quantity + 1 };
    dispatch(updateCartItemByIdAsync(update));
  };
  const handleRemoveQty = () => {
    if (quantity === 1) {
      dispatch(deleteCartItemByIdAsync(id));
    } else {
      const update = { _id: id, quantity: quantity - 1 };
      dispatch(updateCartItemByIdAsync(update));
    }
  };

  const handleProductRemove = () => {
    dispatch(deleteCartItemByIdAsync(id));
  };

  return (
    <Stack
      bgcolor={'white'}
      p={1.5}
      borderRadius={'8px'}
      border={'1px solid #EAE6DF'}
      flexDirection={'row'}
      justifyContent={'space-between'}
      alignItems={'center'}
      spacing={1.5}
      width={'100%'}
      boxSizing={'border-box'}
    >
      {/* Image & details */}
      <Stack direction={'row'} alignItems={'center'} spacing={1.5} sx={{ minWidth: 0, flex: 1 }}>
        <Box
          component={Link}
          to={`/product-details/${productId}`}
          sx={{
            width: is552 ? '56px' : '70px',
            height: is552 ? '56px' : '70px',
            borderRadius: '6px',
            overflow: 'hidden',
            flexShrink: 0,
            border: '1px solid #eee',
          }}
        >
          <img
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            src={thumbnail}
            alt={title}
          />
        </Box>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            component={Link}
            to={`/product-details/${productId}`}
            sx={{
              textDecoration: 'none',
              color: '#0B3B24',
              fontWeight: 600,
              fontSize: '0.88rem',
              display: '-webkit-box',
              WebkitLineClamp: 1,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block" noWrap>
            {brand || 'AL-MURŪJ'}
          </Typography>

          <Stack direction={'row'} alignItems={'center'} mt={0.8} spacing={1}>
            <Stack
              direction={'row'}
              alignItems={'center'}
              sx={{ border: '1px solid #DDD', borderRadius: '4px' }}
            >
              <IconButton size="small" onClick={handleRemoveQty} sx={{ p: 0.3 }}>
                <RemoveIcon fontSize="small" sx={{ fontSize: '0.9rem' }} />
              </IconButton>
              <Typography sx={{ px: 0.8, fontSize: '0.8rem', fontWeight: 600 }}>{quantity}</Typography>
              <IconButton size="small" onClick={handleAddQty} sx={{ p: 0.3 }}>
                <AddIcon fontSize="small" sx={{ fontSize: '0.9rem' }} />
              </IconButton>
            </Stack>
          </Stack>
        </Box>
      </Stack>

      {/* Price & Remove */}
      <Stack alignItems={'flex-end'} spacing={0.5} sx={{ flexShrink: 0, pl: 1 }}>
        <Typography variant="body2" fontWeight={700} color="#0B3B24" sx={{ whiteSpace: 'nowrap' }}>
          {STORE_CURRENCY} {(price * quantity)?.toLocaleString()}
        </Typography>
        <IconButton size="small" onClick={handleProductRemove} sx={{ color: '#888', p: 0.4 }}>
          <DeleteOutlineIcon fontSize="small" />
        </IconButton>
      </Stack>
    </Stack>
  );
};
