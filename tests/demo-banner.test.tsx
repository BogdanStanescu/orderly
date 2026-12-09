import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { DemoBanner } from "../src/components/demo-banner/demo-banner";

describe("DemoBanner", () => {
  beforeEach(() => localStorage.clear());

  it("stays closed after the shopper closes it", async () => {
    const { unmount } = render(<DemoBanner />);
    await userEvent.click(
      screen.getByRole("button", { name: "Close the demo notice" }),
    );
    expect(screen.queryByRole("region", { name: "Demo notice" })).toBeNull();

    unmount();
    render(<DemoBanner />);
    expect(screen.queryByRole("region", { name: "Demo notice" })).toBeNull();
  });
});
