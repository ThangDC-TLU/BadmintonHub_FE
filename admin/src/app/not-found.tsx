// src/app/not-found.tsx
import * as React from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import RefreshIcon from "@mui/icons-material/Refresh";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <Box sx={{ width: "100%" }}>
        <Stack spacing={2} alignItems="center" textAlign="center">
          <Typography variant="h1" component="p" fontWeight={700} sx={{ opacity: 0.1, lineHeight: 1 }}>
            404
          </Typography>

          <Typography variant="h5" fontWeight={600}>
            Không tìm thấy trang
          </Typography>

          <Typography color="text.secondary">
            URL bạn truy cập không tồn tại hoặc đã được di chuyển.
          </Typography>

          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
            <Button
              variant="contained"
              startIcon={<HomeIcon />}
              onClick={() => navigate("/")}
            >
              Về trang chính
            </Button>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={() => window.location.reload()}
            >
              Tải lại
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Container>
  );
}
