import { useState } from "react";
import { Typography } from "@mui/material";
import { ui } from "../../localization/words";
import { StyledLevelButton, StyledLevelList } from "./LevelList.styles";
import RealName from "../../ui/RealName";

// For a computer: the levels on one side, and what one of them has beside it. Rows that
// open below each other would be long and nearly empty there.
// levels: [{ level, realName, details }]. For something else than a level, each has its own
// name and title, and maybe a heading above it. children: a function that shows a level.
const LevelList = ({ levels, firstLevel, children }) => {
  const [chosen, setChosen] = useState(firstLevel ?? levels[0].level);
  const { name } = levels.find(({ level }) => level === chosen);
  return (
    <StyledLevelList>
      <ul>
        {levels.map(({ level, realName, details, title, heading }) => (
          <li key={level}>
            {heading && (
              <Typography variant="subtitle2" component="h3" sx={{ p: 1.5 }}>
                {heading}
              </Typography>
            )}
            <StyledLevelButton
              type="button"
              aria-pressed={level === chosen}
              onClick={() => setChosen(level)}
            >
              {title ?? (
                <>
                  <Typography component="span">{ui.levels[level]}</Typography>
                  <span>
                    <RealName>{realName}</RealName>
                    <Typography
                      component="span"
                      variant="body2"
                      color="text.secondary"
                    >
                      {details}
                    </Typography>
                  </span>
                </>
              )}
            </StyledLevelButton>
          </li>
        ))}
      </ul>
      {/* A new one for each level, so that nothing stays from the one before. */}
      <section key={chosen} aria-label={name ?? ui.levels[chosen]}>
        {children(chosen)}
      </section>
    </StyledLevelList>
  );
};

export default LevelList;
