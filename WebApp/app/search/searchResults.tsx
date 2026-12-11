import { Typography, Box, Paper, Divider, Stack, Chip } from "@mui/material";

type SearchResultsProps = {
  q?: string;
  scope?: "all" | "teaching" | "admin";
};


export default function SearchResults({ q, scope }: SearchResultsProps) {
     
  return (
      <Box sx={{ mt: 10, px: 2, pb: 4 }}>
      <Paper
        elevation={5}
        sx={{
          maxWidth: 1000,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4" component="h1"  sx={{ fontWeight: 600 }}>
              Search results
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Results for your search
            </Typography>
          </Box>

          <Divider />

          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Search term
            </Typography>

            <Typography variant="h6" sx={{ mt: 0.5 }}>
              {q || "No search term"}
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Search in
            </Typography>

            <Box sx={{ mt: 1 }}>
              <Chip
                label={scope || "All"}
                color="primary"
                variant="outlined"
              />
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}