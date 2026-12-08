import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ItonamiOsdkRoot } from "../components/ItonamiOsdkRoot";

describe("Itonami @osdk/react Console", () => {
  it("loads OSDK sessions, approvals, work items and approves pending operation via ConsentDialog", async () => {
    render(<ItonamiOsdkRoot />);

    await waitFor(() => {
      expect(screen.getByText("itonami.work.deploy.staging")).toBeTruthy();
    });

    fireEvent.click(screen.getByText("承認を確認"));
    expect(screen.getByText("外部操作の承認確認")).toBeTruthy();

    fireEvent.click(screen.getByText("承認する"));
    await waitFor(() => {
      expect(screen.getByRole("status").textContent).toContain("appr-osdk-deploy-01");
    });
  });

  it("creates a new WorkItem via useOsdkAction(putWorkItem)", async () => {
    render(<ItonamiOsdkRoot />);

    await waitFor(() => {
      expect(screen.getByText(/Work 統治/)).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: /Work 統治/ }));
    const input = screen.getByLabelText("Work Item タイトル");
    fireEvent.change(input, { target: { value: "Verify Awai OS VM live launch" } });
    fireEvent.click(screen.getByText("Work Item を追加"));

    await waitFor(() => {
      expect(screen.getByText("Verify Awai OS VM live launch")).toBeTruthy();
    });
  });
});
