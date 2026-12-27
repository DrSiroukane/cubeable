import { useEffect, useState } from "react";
import { Close as CloseIcon } from "@mui/icons-material";
import {
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  Radio,
  RadioGroup,
  Slider,
  Switch,
  Typography,
} from "@mui/material";
import {
  StyledSettingsPanel,
  StyledSettingsPanelHeader,
  StyledSettingsPanelBody,
  StyledSettingsPanelFooter,
} from "./SettingsPanel.styles";
import { useThreeAppActions } from "./context";
import { ui } from "./localization/words";

const CubeSizeSetting = ({ value, setValue, disabled }) => {
  const handleChange = (event) => {
    setValue(Number(event.target.value));
  };

  return (
    <div>
      <FormControl sx={{ mt: "2rem" }} disabled={disabled}>
        <FormLabel id="cube-size-label">{ui.playground.cubeSize}</FormLabel>
        <RadioGroup
          row
          aria-labelledby="cube-size-label"
          name="cube-size-group"
          value={value}
          onChange={handleChange}
        >
          <FormControlLabel
            value="2"
            control={<Radio size="small" />}
            label="2"
          />
          <FormControlLabel
            value="3"
            control={<Radio size="small" />}
            label="3"
          />
          <FormControlLabel
            value="4"
            control={<Radio size="small" />}
            label="4"
          />
          <FormControlLabel
            value="5"
            control={<Radio size="small" />}
            label="5"
          />
        </RadioGroup>
      </FormControl>
    </div>
  );
};

const ScrambleMovesSetting = ({ value, setValue }) => {
  const handleChange = (_event, newValue) => {
    setValue(newValue);
  };

  return (
    <div>
      <FormControl sx={{ width: "100%" }}>
        <FormLabel id="scramble-moves-label">
          {ui.playground.scrambleMoves}
        </FormLabel>
        <Slider
          aria-labelledby="scramble-moves-label"
          size="small"
          min={10}
          max={100}
          step={1}
          valueLabelDisplay="auto"
          value={value}
          onChange={handleChange}
        />
      </FormControl>
    </div>
  );
};

const AnimationSpeedSetting = ({ value, setValue }) => {
  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ width: "100%" }}>
        <FormLabel id="animation-speed-label">
          {ui.playground.animationSpeed}
        </FormLabel>
        <Slider
          aria-labelledby="animation-speed-label"
          size="small"
          min={100}
          max={5000}
          step={25}
          valueLabelDisplay="auto"
          value={value}
          onChange={handleChange}
        />
      </FormControl>
    </div>
  );
};

const AutoRotateSetting = ({ value, setValue }) => {
  const handleChange = (event) => {
    setValue(event.target.checked);
  };

  return (
    <div>
      <FormControl>
        <FormLabel id="auto-rotate-label">{ui.playground.autoRotate}</FormLabel>
        <FormControlLabel
          sx={{ mt: ".25rem" }}
          control={
            <Switch
              aria-labelledby="auto-rotate-label"
              size="small"
              checked={value}
              onClick={handleChange}
            />
          }
          label={value ? ui.playground.on : ui.playground.off}
        />
      </FormControl>
    </div>
  );
};

const AutoRotateSpeedSetting = ({ value, setValue }) => {
  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ width: "100%" }}>
        <FormLabel id="auto-rotate-speed-label">
          {ui.playground.autoRotateSpeed}
        </FormLabel>
        <Slider
          aria-labelledby="auto-rotate-speed-label"
          size="small"
          min={0.0}
          max={10.0}
          step={0.1}
          valueLabelDisplay="auto"
          value={value}
          onChange={handleChange}
        />
      </FormControl>
    </div>
  );
};

const AxesEnabledSetting = ({ value, setValue }) => {
  const handleChange = (event) => {
    setValue(event.target.checked);
  };

  return (
    <div>
      <FormControl>
        <FormLabel id="axes-enabled-label">{ui.playground.axes}</FormLabel>
        <FormControlLabel
          sx={{ mt: ".25rem" }}
          control={
            <Switch
              aria-labelledby="axes-enabled-label"
              size="small"
              checked={value}
              onClick={handleChange}
            />
          }
          label={value ? ui.playground.on : ui.playground.off}
        />
      </FormControl>
    </div>
  );
};

const ShowMoveLabelsSetting = ({ value, setValue }) => {
  const handleChange = (event) => {
    setValue(event.target.checked);
  };

  return (
    <div>
      <FormControl>
        <FormLabel id="show-move-labels-label">
          {ui.playground.moveLabels}
        </FormLabel>
        <FormControlLabel
          sx={{ mt: ".25rem" }}
          control={
            <Switch
              aria-labelledby="show-move-labels-label"
              size="small"
              checked={value}
              onClick={handleChange}
            />
          }
          label={value ? ui.playground.on : ui.playground.off}
        />
      </FormControl>
    </div>
  );
};

const ScrambleEnabledSetting = ({ value, setValue }) => {
  const handleChange = (event) => {
    setValue(event.target.checked);
  };

  return (
    <div>
      <FormControl>
        <FormLabel id="scramble-enabled-label">
          {ui.playground.scramble}
        </FormLabel>
        <FormControlLabel
          sx={{ mt: ".25rem" }}
          control={
            <Switch
              aria-labelledby="scramble-enabled-label"
              size="small"
              checked={value}
              disabled={value}
              onClick={handleChange}
            />
          }
          label={value ? ui.playground.on : ui.playground.off}
        />
      </FormControl>
    </div>
  );
};

const CubeSettings = () => {
  const threeAppActions = useThreeAppActions();
  const [settings, setSettings] = useState(threeAppActions.getSettings);

  useEffect(() => {
    threeAppActions.addSettingsChangedListener(setSettings);
    return () => threeAppActions.removeSettingsChangedListener(setSettings);
  }, [threeAppActions]);

  return (
    <>
      <CubeSizeSetting
        value={settings.cubeSize}
        setValue={threeAppActions.setCubeSize}
        disabled={settings.scrambleEnabled}
      />
      <ScrambleMovesSetting
        value={settings.scrambleMoves}
        setValue={threeAppActions.setScrambleMoves}
      />
      <AnimationSpeedSetting
        value={settings.animationSpeed}
        setValue={threeAppActions.setAnimationSpeed}
      />
      <AutoRotateSetting
        value={settings.autoRotate}
        setValue={threeAppActions.setAutoRotate}
      />
      <AutoRotateSpeedSetting
        value={settings.autoRotateSpeed}
        setValue={threeAppActions.setAutoRotateSpeed}
      />
      <AxesEnabledSetting
        value={settings.axesEnabled}
        setValue={threeAppActions.setAxesEnabled}
      />
      <ShowMoveLabelsSetting
        value={settings.showMoveLabels}
        setValue={threeAppActions.setShowMoveLabels}
      />
      <ScrambleEnabledSetting
        value={settings.scrambleEnabled}
        setValue={threeAppActions.setScrambleEnabled}
      />
    </>
  );
};

const SettingsPanel = ({ onClose, showSettings, backToMainMenu }) => {
  return (
    <StyledSettingsPanel>
      <StyledSettingsPanelHeader>
        <Typography variant="h6" component="h2">
          {ui.playground.settings}
        </Typography>
        <IconButton
          color="inherit"
          aria-label={ui.playground.close}
          onClick={onClose}
        >
          <CloseIcon />
        </IconButton>
      </StyledSettingsPanelHeader>
      <Divider />
      <StyledSettingsPanelBody>
        {/* TODO: add settings for the single size cubes */}
        {showSettings && <CubeSettings />}
      </StyledSettingsPanelBody>
      <StyledSettingsPanelFooter>
        <Button onClick={backToMainMenu}>{ui.backToMainMenu}</Button>
      </StyledSettingsPanelFooter>
    </StyledSettingsPanel>
  );
};

export default SettingsPanel;
