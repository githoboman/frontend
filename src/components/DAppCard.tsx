'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardMedia, Typography, Chip, Box, Fade, IconButton } from '@mui/material';
import { Star, Launch, People, TrendingUp, Verified } from '@mui/icons-material';
import { SuiDapp } from '@/types';

interface DAppCardProps {
  dapp: SuiDapp;
}

export function DAppCard({ dapp }: DAppCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const averageRating = dapp.total_ratings > 0 ? dapp.rating_sum / dapp.total_ratings : 0;
  const displayRating = Math.round(averageRating * 10) / 10;

  const categoryLabels = {
    0: 'DeFi',
    1: 'NFT',
    2: 'Gaming',
    3: 'Social DAO',
    4: 'Dev Tools',
    5: 'Bridge',
    6: 'Analytics',
    7: 'Other',
  };

  return (
    <Fade in={true} timeout={500}>
      <Card
        component={Link}
        href={`/dapp/${dapp.id}`}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          textDecoration: 'none',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: (theme) => theme.shadows[8],
          },
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Banner Image */}
        <Box sx={{ position: 'relative', height: 140, bgcolor: 'primary.main' }}>
          {dapp.banner_url ? (
            <CardMedia
              component="img"
              height="140"
              image={dapp.banner_url}
              alt={`${dapp.name} banner`}
            />
          ) : (
            <Box
              sx={{
                height: '100%',
                background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          )}

          {/* Verified Badge */}
          {dapp.is_verified && (
            <Chip
              icon={<Verified />}
              label="Verified"
              size="small"
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: 'success.main',
                color: 'white',
                fontSize: '0.7rem',
              }}
            />
          )}

          {/* Sui Native Badge */}
          {dapp.is_sui_native && (
            <Chip
              label="Sui Native"
              size="small"
              sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                bgcolor: 'secondary.main',
                color: 'white',
                fontSize: '0.7rem',
              }}
            />
          )}
        </Box>

        <CardContent sx={{ flexGrow: 1, p: 3 }}>
          {/* Logo and Basic Info */}
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: 'grey.100',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              {dapp.logo_url ? (
                <Image
                  src={dapp.logo_url}
                  alt={`${dapp.name} logo`}
                  width={48}
                  height={48}
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <Typography variant="h6" color="text.secondary">
                  {dapp.name.charAt(0)}
                </Typography>
              )}
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="h6" component="h3" sx={{ fontWeight: 600, mb: 0.5 }}>
                {dapp.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {dapp.tagline}
              </Typography>
            </Box>
          </Box>

          {/* Rating */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Star sx={{ fontSize: 16, color: 'warning.main' }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {displayRating}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              ({dapp.total_ratings} ratings)
            </Typography>
          </Box>

          {/* Category */}
          <Box sx={{ mb: 2 }}>
            <Chip
              label={categoryLabels[dapp.category as keyof typeof categoryLabels] || 'Other'}
              size="small"
              sx={{ fontSize: '0.75rem' }}
            />
          </Box>

          {/* Stats */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <People sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {dapp.monthly_active_users.toLocaleString()}
              </Typography>
            </Box>
            {dapp.total_value_locked > 0 && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <TrendingUp sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  ${dapp.total_value_locked.toLocaleString()}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Tags */}
          {dapp.tags.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
              {dapp.tags.slice(0, 3).map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  variant="outlined"
                  sx={{ fontSize: '0.7rem', height: 24 }}
                />
              ))}
              {dapp.tags.length > 3 && (
                <Typography variant="caption" color="text.secondary">
                  +{dapp.tags.length - 3} more
                </Typography>
              )}
            </Box>
          )}

          {/* Footer */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Typography variant="body2" color="text.secondary">
              by {dapp.developer_name}
            </Typography>
            <IconButton
              size="small"
              sx={{
                opacity: isHovered ? 1 : 0.5,
                transition: 'opacity 0.2s ease-in-out',
              }}
            >
              <Launch sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </CardContent>
      </Card>
    </Fade>
  );
}