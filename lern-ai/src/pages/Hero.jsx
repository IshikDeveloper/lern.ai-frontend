import React from "react";
import { Box, Typography, Button, Stack, Container } from "@mui/material";
import { useTheme } from "../contexts/ThemeContext";

export default function Hero() {
  const { theme } = useTheme();
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={4} alignItems="center" textAlign="center">
          {/* Logo / Title */}
          <Typography
            variant="h2"
            component="h1"
            fontWeight="bold"
            sx={{ fontSize: { xs: "2.5rem", md: "4rem" } }}
          >
            lern
            <Box
              component="span"
              sx={{
                background: "linear-gradient(135deg, #6ae3ff, #b794f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: "inherit",
              }}
            >
              .ai
            </Box>
          </Typography>

          {/* Subtitle */}
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: "600px" }}
          >
            The AI that makes learning faster, smarter, and more personal.
          </Typography>

          {/* CTA buttons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
          >
            <Button variant="contained" size="large" color="primary">
              Get Started
            </Button>
            <Button variant="outlined" size="large" color="primary">
              Learn More
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
