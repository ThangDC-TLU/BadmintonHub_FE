import {
  AppBar, Toolbar, IconButton, Stack, Avatar, Badge, TextField, InputAdornment
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SearchIcon from "@mui/icons-material/Search";

type Props = {
  onOpenSidebar?: () => void;
  drawerWidth?: number;           // = 260 nếu không truyền
};

export default function Topbar({ onOpenSidebar, drawerWidth = 260 }: Props) {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        zIndex: (t) => t.zIndex.drawer + 1,
        ml: { md: `${drawerWidth}px` },                  
        width: { md: `calc(100% - ${drawerWidth}px)` },
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <IconButton onClick={onOpenSidebar} sx={{ display: { md: "none" } }}>
          <MenuIcon />
        </IconButton>
        <Stack direction="row" alignItems="center" sx={{ width: "100%" }} spacing={2}>
          <TextField
            placeholder="Search…"
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{
              maxWidth: 980,
              mx: "auto",                      
              bgcolor: "action.hover",
              borderRadius: 2,
              "& fieldset": { border: "none" },
            }}
          />

          {/* Actions */}
          <IconButton>
            <Badge color="primary" variant="dot">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <Avatar sx={{ width: 32, height: 32 }}>U</Avatar>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
