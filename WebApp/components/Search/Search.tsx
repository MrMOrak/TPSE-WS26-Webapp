'use client';

import { useRouter } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';

import FormControl from '@mui/material/FormControl';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

// Specify the scope to adapt the search to a specific area.
type SearchProps = {
  scope: 'all' | 'teaching' | 'admin' | 'thesen' | 'research';
};

export default function Search({ scope }: SearchProps) {
  const [query, setQuery] = useState('');
  const [searchConfirmed, setSearchConfirmed] = useState(false);

  const router = useRouter();

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoSearchTriggered = useRef(false);
  const originUrlRef = useRef<string | null>(null); 

  // Trigger search after 300 ms without typing.
  useEffect(() => {
    const trimmedQuery = query.trim();

    // Return to the original page if an automatic search is cleared.
    if (!trimmedQuery) {
      if (autoSearchTriggered.current && !searchConfirmed) {
        autoSearchTriggered.current = false;

        if (originUrlRef.current) {
          router.replace(originUrlRef.current);
        }
      }
      return;
    }

    timeoutRef.current = setTimeout(() => {
      // Remember the original page before opening the search results.
      if (!window.location.pathname.startsWith('/search')) {
        originUrlRef.current =
          window.location.pathname + window.location.search;
      }

      autoSearchTriggered.current = true;

      router.replace(
        `/search?q=${encodeURIComponent(trimmedQuery)}&scope=${scope}`
      );

      timeoutRef.current = null;
    }, 300);

    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [query, router, scope, searchConfirmed]);

  // Trigger search immediately when Enter is pressed.
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      const trimmedQuery = query.trim();

      if (!trimmedQuery) return;

      setSearchConfirmed(true);
      autoSearchTriggered.current = false;

      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      router.push(
        `/search?q=${encodeURIComponent(trimmedQuery)}&scope=${scope}`
      );
    }
  }

  return (
    <FormControl
      sx={{ width: { xs: '100%', md: '25ch' } }}
      variant="outlined"
    >
      <OutlinedInput
        size="small"
        id="search"
        placeholder="Search..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);

          if (event.target.value.trim()) {
            setSearchConfirmed(false);
          }
        }}
        onKeyDown={handleKeyDown}
        sx={{ flexGrow: 1 }}
        startAdornment={
          <InputAdornment position="start" sx={{ color: 'text.primary' }}>
            <SearchRoundedIcon fontSize="small" />
          </InputAdornment>
        }
        inputProps={{
          'aria-label': 'search',
        }}
      />
    </FormControl>
  );
}

