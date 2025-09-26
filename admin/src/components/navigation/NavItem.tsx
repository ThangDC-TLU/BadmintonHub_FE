import { ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { NavLink } from "react-router-dom";

type Props = { to: string; icon: React.ReactNode; label: string; onClick?: () => void; };

export default function NavItem({ to, icon, label, onClick }: Props) {
  return (
    <ListItemButton
      component={NavLink}
      to={to}
      onClick={onClick}
      // thêm "end" cho link "/" nếu cần tránh bị active cùng lúc
      // end
      sx={{
        borderRadius: 1.5,
        px: 1.25, py: 1,
        color: "rgba(255,255,255,0.92)",
        "& .MuiListItemIcon-root": { minWidth: 36, color: "rgba(255,255,255,0.72)" },
        "&:hover": { bgcolor: "rgba(255,255,255,0.06)" },
        "&.active": {
          bgcolor: "rgba(255,255,255,0.12)",
          color: "#fff",
          "& .MuiListItemIcon-root": { color: "primary.main" },
        },
      }}
    >
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText
        primary={label}
        primaryTypographyProps={{ fontWeight: 700 }}
      />
    </ListItemButton>
  );
}
