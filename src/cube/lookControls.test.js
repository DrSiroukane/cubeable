import { PerspectiveCamera, Vector2, Vector3 } from "three";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getLook, isUpsideDown, setLook } from "./look.js";
import { LookControls } from "./lookControls.js";
import { getTurn } from "./swipe.js";

const HEIGHT = 400;
const SIZE = { width: 400, height: HEIGHT };

describe("LookControls", () => {
  let camera, element, controls;

  beforeEach(() => {
    camera = new PerspectiveCamera(34, 1, 1, 100);
    camera.position.set(4, 4, 12);
    element = document.createElement("div");
    Object.defineProperty(element, "clientHeight", { value: HEIGHT });
    element.setPointerCapture = () => {};
    element.releasePointerCapture = () => {};
    document.body.append(element);
    controls = new LookControls(camera, element);
    controls.canTurnOver = true;
    controls.enableDamping = true;
    controls.dampingFactor = 0.9;
  });

  afterEach(() => {
    controls.dispose();
    element.remove();
  });

  // The page of the tests knows no pageX and no kind of pointer.
  const point = (type, target, x, y, pointerType) => {
    const at = { clientX: x, clientY: y };
    const event = new MouseEvent(type, { bubbles: true, button: 0, ...at });
    const more = { pointerId: 1, pointerType, pageX: x, pageY: y };
    for (const [name, value] of Object.entries(more)) {
      Object.defineProperty(event, name, { value });
    }
    target.dispatchEvent(event);
  };

  // In small steps, like a real finger. onStep is called after each of them.
  const drag = (right, down, { onStep, pointerType = "mouse" } = {}) => {
    const numSteps = 100;
    point("pointerdown", element, 0, 0, pointerType);
    for (let i = 1; i <= numSteps; i++) {
      const part = i / numSteps;
      point("pointermove", document, right * part, down * part, pointerType);
      controls.update();
      onStep?.();
    }
    point("pointerup", document, right, down, pointerType);
    for (let i = 0; i < 10; i++) controls.update();
  };

  const findOnScreen = (position) => {
    camera.updateMatrixWorld();
    return position.clone().project(camera);
  };

  // The point of the cube that is nearest to the user.
  const getNearest = () => camera.position.clone().setLength(1.5);

  it.each(["mouse", "touch"])(
    "turns the cube over as often as the user likes, with a %s",
    (pointerType) => {
      const start = camera.position.clone();
      const ups = new Set();
      // Three times around, and each time over the top and below the bottom.
      const onStep = () => ups.add(camera.up.y);
      drag(0, 3 * HEIGHT, { onStep, pointerType });
      expect([...ups].sort()).toEqual([-1, 1]);
      expect(camera.position.distanceTo(start)).toBeLessThan(0.01);
      expect(isUpsideDown(camera)).toBe(false);

      drag(0, -HEIGHT / 2, { pointerType });
      expect(isUpsideDown(camera)).toBe(true);
      drag(0, -HEIGHT / 2, { pointerType });
      expect(camera.position.distanceTo(start)).toBeLessThan(0.01);
      expect(isUpsideDown(camera)).toBe(false);
    }
  );

  it("stops straight above and below the cube in a lesson", () => {
    controls.canTurnOver = false;
    drag(0, 2 * HEIGHT);
    expect(isUpsideDown(camera)).toBe(false);
    expect(getLook(camera).height).toBeCloseTo(Math.PI / 2);
    drag(0, -2 * HEIGHT);
    expect(isUpsideDown(camera)).toBe(false);
    expect(getLook(camera).height).toBeCloseTo(-Math.PI / 2);
  });

  it("never jumps on the way", () => {
    let before = camera.quaternion.clone();
    const angles = [];
    const onStep = () => {
      angles.push(camera.quaternion.angleTo(before));
      before = camera.quaternion.clone();
    };
    drag(0, 2 * HEIGHT, { onStep });
    drag(0, -2 * HEIGHT, { onStep });
    // 100 steps for two times around.
    expect(Math.max(...angles)).toBeLessThan((4 * Math.PI) / 100 + 0.01);
  });

  it.each([false, true])(
    "lets the cube follow the finger, upside down: %s",
    (isOver) => {
      if (isOver) drag(0, HEIGHT / 2);
      expect(isUpsideDown(camera)).toBe(isOver);
      const nearest = getNearest();
      drag(20, 0);
      expect(findOnScreen(nearest).x).toBeGreaterThan(0.01);
      const next = getNearest();
      drag(0, 20);
      expect(findOnScreen(next).y).toBeLessThan(-0.01);
    }
  );

  it("still goes around the cube without an end", () => {
    const start = camera.position.clone();
    drag(4 * HEIGHT, 0);
    expect(camera.position.distanceTo(start)).toBeLessThan(0.01);
    expect(isUpsideDown(camera)).toBe(false);
  });

  it("keeps the distance, also after the cube was pushed aside", () => {
    controls.target.set(1, 2, 0);
    controls.update();
    const distance = camera.position.distanceTo(controls.target);
    drag(30, HEIGHT / 2);
    expect(isUpsideDown(camera)).toBe(true);
    expect(camera.position.distanceTo(controls.target)).toBeCloseTo(distance);
  });

  it("knows what a swipe turns when the cube is upside down", () => {
    const swipeRight = new Vector2(30, 0);
    const top = new Vector3(0, 1, 1.5);
    const turn = () => {
      camera.lookAt(0, 0, 0);
      camera.updateMatrixWorld();
      return getTurn(camera, SIZE, top, swipeRight);
    };
    setLook(camera, { angle: 0.1, height: 0.2 });
    expect(turn()).toBe("U'");
    // The front again, but the other way up.
    setLook(camera, { angle: 0.1 + Math.PI, height: Math.PI - 0.2 });
    expect(isUpsideDown(camera)).toBe(true);
    expect(turn()).toBe("U");
  });
});

describe("getLook", () => {
  it.each([
    [0.3, 0.4],
    [-2, -1.2],
    [0.3, 1.7],
    [-1, 3],
    [2.5, -1.7],
    [1, -3],
  ])("gives back what was set: %d around, %d high", (angle, height) => {
    const camera = new PerspectiveCamera();
    camera.position.set(3, 4, 12);
    setLook(camera, { angle, height });
    expect(getLook(camera).angle).toBeCloseTo(angle);
    expect(getLook(camera).height).toBeCloseTo(height);
    expect(camera.position.length()).toBeCloseTo(13);
  });
});
