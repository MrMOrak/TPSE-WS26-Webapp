'use client';

import Stack from '@mui/material/Stack';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import MenuButton from './MenuButton';
import ColorModeIconDropdown from '../../shared-theme/ColorModeIconDropdown';
import { Typography } from "@mui/material";

import Search from '../Search/Search';



export default function Header() {
  return (
    <Stack
      direction="row"
      sx={{
        display: { xs: 'none', md: 'flex' },
        width: '100%',
        boxSizing: 'border-box',
        alignItems:  'center' ,
        pt: 1.5,
      }}
      
    >
      <Typography variant="h4" sx={{ textAlign: "left"}}> 
        Institut für Geodesie
      </Typography>
      <Stack direction="row" sx={{ gap: 1, ml:"auto" }}>
        <Search scope="all"/>
        
        <MenuButton showBadge aria-label="Open notifications">
          <NotificationsRoundedIcon />
        </MenuButton>
        <ColorModeIconDropdown />
      </Stack>
    </Stack>
  );
}