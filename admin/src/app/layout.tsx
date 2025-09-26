import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";
import Topbar from "@components/navigation/Topbar";
import Sidebar from "@components/navigation/Sidebar";

const drawerWidth = 260;

export default function AppLayout() {
  const [openMobile, setOpenMobile] = useState(false);

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar
        openMobile={openMobile}
        onCloseMobile={() => setOpenMobile(false)}
        width={drawerWidth}
      />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,          
          display: "flex",
          flexDirection: "column"
        }}
      >
        <Topbar
          onOpenSidebar={() => setOpenMobile(true)}
        />
        <Toolbar />
        
        <Box sx={{ px: 3, py: 2 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
