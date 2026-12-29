import { useState, useSyncExternalStore } from "react";
import {
  School as LearnerIcon,
  Slideshow as CoachIcon,
  SwitchAccount as RoleIcon,
} from "@mui/icons-material";
import {
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
} from "@mui/material";
import { coach } from "../../localization/words";
import {
  getCoaching,
  startCoaching,
  stopCoaching,
  subscribeToCoaching,
} from "./coaching";

const ROLES = [
  { id: "learner", Icon: LearnerIcon, start: stopCoaching, tab: "learn" },
  { id: "coach", Icon: CoachIcon, start: startCoaching, tab: "teach" },
];

// From one kind of pages to the other, on every tab. It is a menu, as a child could press a
// switch by mistake, and only there for who has used both. onSwitch gets the page that
// comes first.
const RoleButton = ({ onSwitch }) => {
  const { isCoach, hasCoached } = useSyncExternalStore(
    subscribeToCoaching,
    getCoaching
  );
  const [anchor, setAnchor] = useState(null);
  if (!hasCoached) return null;

  const current = isCoach ? "coach" : "learner";
  const choose = ({ id, start, tab }) => {
    setAnchor(null);
    if (id === current) return;
    start();
    onSwitch(tab);
  };

  return (
    <>
      <IconButton
        color="inherit"
        aria-label={coach.role.choice}
        title={coach.role.choice}
        aria-haspopup="menu"
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        <RoleIcon />
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
      >
        {ROLES.map((role) => (
          <MenuItem
            key={role.id}
            role="menuitemradio"
            aria-checked={role.id === current}
            selected={role.id === current}
            sx={{ minHeight: 48 }}
            onClick={() => choose(role)}
          >
            <ListItemIcon>
              <role.Icon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{coach.role[role.id]}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default RoleButton;
