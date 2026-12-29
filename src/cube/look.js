// From where the camera looks at the cube: how far it is around it, and how high above
// it, in radians. Straight above is a quarter turn high. Further than that, it has gone
// over the top and sees the cube upside down.
import { Vector3 } from "three";

const CENTRE = new Vector3();

export const isUpsideDown = (camera) => camera.up.y < 0;

export const getLook = (camera, centre = CENTRE) => {
  const { x, y, z } = camera.position.clone().sub(centre);
  const height = Math.atan2(y, Math.hypot(x, z));
  if (!isUpsideDown(camera)) return { angle: Math.atan2(x, z), height };
  // It came from the other side, over the top or below the bottom.
  return {
    angle: Math.atan2(-x, -z),
    height: (height < 0 ? -Math.PI : Math.PI) - height,
  };
};

// Goes around the cube, up and down, but not closer.
export const setLook = (camera, { angle, height }, centre = CENTRE) => {
  const distance = camera.position.distanceTo(centre);
  const flatDistance = distance * Math.cos(height);
  camera.up.set(0, flatDistance < 0 ? -1 : 1, 0);
  camera.position
    .set(
      flatDistance * Math.sin(angle),
      distance * Math.sin(height),
      flatDistance * Math.cos(angle)
    )
    .add(centre);
};
