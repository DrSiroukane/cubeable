// Looks around the cube with a finger or the mouse. The controls of three.js stop
// straight above and below the cube. Where the user solves something, these go on, as a
// real cube can be turned over too. The cube never leans to one side, so it is easy to put
// it right again.
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { getLook, isUpsideDown, setLook } from "./look";

export class LookControls extends OrbitControls {
  canTurnOver = false;

  // Upside down, the other way round, so that the cube still follows the finger.
  _rotateLeft(angle) {
    super._rotateLeft(isUpsideDown(this.object) ? -angle : angle);
  }

  _rotateUp(angle) {
    if (!this.canTurnOver) {
      super._rotateUp(angle);
      return;
    }
    const look = getLook(this.object, this.target);
    const height = look.height + angle;
    setLook(this.object, { ...look, height }, this.target);
  }
}
