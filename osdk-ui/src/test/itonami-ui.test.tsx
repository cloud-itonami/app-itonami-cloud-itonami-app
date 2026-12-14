import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ItonamiOsdkRoot } from "../components/ItonamiOsdkRoot";

describe("Itonami Codex / OSDK Agent Workbench", () => {
  it("renders RIPO Kinetic trace + 5 formal invariants and executes a coding turn via OSDK action", async () => {
    render(<ItonamiOsdkRoot />);

    await waitFor(() => {
      expect(screen.getByText("OSDK Agent · Codex Kernel")).toBeTruthy();
      expect(screen.getByText("kinetic-no-enactment-without-allow")).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: /コーディングターン実行/ }));

    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toContain("Agent ターン完了");
    });
  });

  it("blocks forbidden boundary attempts with Admission=deny and zero enactments", async () => {
    render(<ItonamiOsdkRoot />);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /禁止境界の遮断テスト/ })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: /禁止境界の遮断テスト/ }));

    await waitFor(() => {
      expect(screen.getByText("Admission: deny")).toBeTruthy();
      expect(screen.getByText("Enacted: 0")).toBeTruthy();
    });
  });

  it("switches to Approvals tab and approves pending operation via ConsentDialog", async () => {
    render(<ItonamiOsdkRoot />);

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /承認・Work 監査/ })).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: /承認・Work 監査/ }));
    fireEvent.click(screen.getByText("承認を確認"));
    fireEvent.click(screen.getByText("承認する"));

    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toContain("appr-osdk-deploy-01");
    });
  });
});
