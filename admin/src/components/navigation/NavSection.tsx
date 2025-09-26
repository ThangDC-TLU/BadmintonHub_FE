import { List, ListSubheader } from "@mui/material";
import NavItem from "./NavItem";
import type { NavSection as Section } from "./nav.config";

type Props = {
  section: Section;
  onItemClick?: () => void; // đóng drawer khi mobile click
};

export default function NavSection({ section, onItemClick }: Props) {
  return (
    <List
      disablePadding
      subheader={
        section.subheader ? (
          <ListSubheader sx={{ bgcolor: "transparent", color: "text.secondary" }}>
            {section.subheader}
          </ListSubheader>
        ) : undefined
      }
      sx={{ px: 1, py: 1 }}
    >
      {section.items.map((it) => (
        <NavItem key={it.to} to={it.to} label={it.label} icon={it.icon} onClick={onItemClick} />
      ))}
    </List>
  );
}
