import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearProgress, markStepDone } from "../../lessons/progress";
import { protectFirstProgress, protectProgress } from "./protect";

const FIREFOX = "Mozilla/5.0 (Android 15; Mobile; rv:146.0) Firefox/146.0";

const useBrowser = ({ storage, userAgent = "" }) =>
  vi.stubGlobal("navigator", { userAgent, storage });

const makeStorage = (isProtected, isAllowed = true) => ({
  persisted: vi.fn(async () => isProtected),
  persist: vi.fn(async () => isAllowed),
});

// The browser answers a little later.
const wait = () => new Promise((resolve) => setTimeout(resolve));

beforeEach(clearProgress);
afterEach(() => vi.unstubAllGlobals());

describe("keeping the progress from being deleted by the browser", () => {
  it("asks once there is something to lose, and only once", async () => {
    const storage = makeStorage(false);
    useBrowser({ storage });
    protectFirstProgress();
    await wait();
    expect(storage.persist).not.toHaveBeenCalled();
    markStepDone("cross/goal");
    markStepDone("cross/trick");
    await wait();
    expect(storage.persist).toHaveBeenCalledOnce();
  });

  it("asks at the start if there is some progress", async () => {
    const storage = makeStorage(false);
    useBrowser({ storage });
    markStepDone("cross/goal");
    protectFirstProgress();
    await wait();
    expect(storage.persist).toHaveBeenCalledOnce();
  });

  it("does not ask again for what is safe already", async () => {
    const storage = makeStorage(true);
    useBrowser({ storage });
    expect(await protectProgress()).toBe(true);
    expect(storage.persist).not.toHaveBeenCalled();
  });

  it("never asks out of the blue where the user would see it", async () => {
    const storage = makeStorage(false);
    useBrowser({ storage, userAgent: FIREFOX });
    markStepDone("cross/goal");
    protectFirstProgress();
    await wait();
    expect(storage.persist).not.toHaveBeenCalled();
    // After a tap on the button to save it.
    expect(await protectProgress()).toBe(true);
    expect(storage.persist).toHaveBeenCalledOnce();
  });

  it("works without it, in an old browser or in a private window", async () => {
    useBrowser({});
    expect(await protectProgress()).toBe(false);
    useBrowser({ storage: makeStorage(false, false) });
    expect(await protectProgress()).toBe(false);
    const refuse = async () => {
      throw new Error("SecurityError");
    };
    useBrowser({ storage: { persisted: refuse, persist: refuse } });
    expect(await protectProgress()).toBe(false);
  });
});
