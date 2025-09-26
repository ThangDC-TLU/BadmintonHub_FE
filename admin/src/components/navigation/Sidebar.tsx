import { Drawer, Toolbar, Box, Typography, Divider } from "@mui/material";
import { alpha } from "@mui/material/styles";   // <— dùng alpha để làm hover/active mượt
import NavSection from "./NavSection";
import navConfig from "./nav.config";

type Props = { openMobile: boolean; onCloseMobile: () => void; width?: number; };
const DEFAULT_WIDTH = 260;

const NAV = {
  bg: "#1C2536",
  text: "rgba(255,255,255,0.92)",
  subtext: "rgba(255,255,255,0.64)",
  icon: "rgba(255,255,255,0.72)",
  hover: alpha("#ffffff", 0.06),
  active: alpha("#ffffff", 0.12),
  divider: alpha("#ffffff", 0.08),
};

export default function Sidebar({ openMobile, onCloseMobile, width = DEFAULT_WIDTH }: Props) {
  const content = (
    <Box sx={{ height: 1, display: "flex", flexDirection: "column", color: NAV.text }}>
      <Toolbar sx={{ px: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ width: 28, height: 28, bgcolor: "primary.main", borderRadius: 1 }} />
          <Box>
            <Typography fontWeight={700}>BadmintonHub</Typography>
          </Box>
        </Box>
      </Toolbar>

      <Divider sx={{ borderColor: NAV.divider }} />

      <Box sx={{ flex: 1, overflowY: "auto", px: 1, py: 1 }}>
        {navConfig.map((sec, i) => (
          <NavSection key={i} section={sec} onItemClick={onCloseMobile} />
        ))}
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile */}
      <Drawer
        open={openMobile}
        onClose={onCloseMobile}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width, boxSizing: "border-box",
            bgcolor: NAV.bg, color: NAV.text,
          },
        }}
      >
        {content}
      </Drawer>

      {/* Desktop */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width, boxSizing: "border-box",
            bgcolor: NAV.bg, color: NAV.text,
          },
        }}
      >
        {content}
      </Drawer>
    </>
  );
}
