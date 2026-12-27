// Here the user types in the colours of a real pyramid, side after side.
import { own } from "../../localization/words";
import OwnBySides from "./OwnBySides";
import { PYRAMID_TO_TYPE } from "./pyramidSides";

const OwnPyramid = (props) => (
  <OwnBySides
    puzzle={PYRAMID_TO_TYPE}
    getWords={() => own.pyramid}
    {...props}
  />
);

export default OwnPyramid;
