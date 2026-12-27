import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LanguageProvider from "../localization/LanguageProvider";
import { PAGE_WORDS } from "../localization/pageWords";
import { LANGUAGES, chooseLanguage } from "../localization/words";
import { CrashGuard, WordsFailed } from "./AppFailed";

const Broken = () => {
  throw new Error("Broken");
};

describe("when the app does not work", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it.each(Object.keys(LANGUAGES))("says so after a crash (%s)", (language) => {
    chooseLanguage(language);
    render(
      <CrashGuard>
        <Broken />
      </CrashGuard>
    );
    const { crashed, start } = PAGE_WORDS[language].failed;
    const card = screen.getByRole("alert");
    expect(card).toHaveTextContent(crashed);
    expect(card).toHaveAttribute("dir", language === "ar" ? "rtl" : "ltr");
    expect(screen.getByRole("button", { name: start })).toBeVisible();
  });

  it("does not open the broken screen again", () => {
    window.history.replaceState({ tab: "solve", screenId: "cube3" }, "");
    render(
      <CrashGuard>
        <Broken />
      </CrashGuard>
    );
    fireEvent.click(screen.getByRole("button", { name: "Back to the start" }));
    expect(window.history.state).toBeNull();
  });

  it("shows nothing of that when all is well", () => {
    render(
      <CrashGuard>
        <p>Hello</p>
      </CrashGuard>
    );
    expect(screen.getByText("Hello")).toBeVisible();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("can be asked again when the words did not come", async () => {
    chooseLanguage("fr");
    vi.spyOn(LANGUAGES.fr, "load").mockRejectedValue(new Error("No internet"));
    render(
      <LanguageProvider whenFailed={<WordsFailed />}>
        <p>Hello</p>
      </LanguageProvider>
    );
    expect(
      await screen.findByRole("button", { name: "Réessayer" })
    ).toBeVisible();
    expect(screen.queryByText("Hello")).not.toBeInTheDocument();
  });
});
