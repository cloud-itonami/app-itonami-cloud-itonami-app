import { useEffect, useRef } from "react";

export interface ConsentDialogProps {
  readonly open: boolean;
  readonly operationName: string;
  readonly target: string;
  readonly endpoint: string;
  readonly onApprove: () => void;
  readonly onDeny: () => void;
}

/**
 * Native-dialog consent gate. Approve is explicit per operation; closing the
 * dialog without choosing (Esc) counts as denial and sends no request.
 */
export function ConsentDialog(props: ConsentDialogProps) {
  const { open, operationName, target, endpoint, onApprove, onDeny } = props;
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open ]);

  return (
    // No role="dialog"/aria-modal: the native modal already provides them.
    <dialog
      ref={ref}
      aria-labelledby="consent-title"
      onClose={onDeny}
      className="consent-dialog"
    >
      <h1 id="consent-title">この操作を承認しますか</h1>
      <dl>
        <dt>操作</dt>
        <dd>{operationName}</dd>
        <dt>対象</dt>
        <dd>{target}</dd>
        <dt>送信先</dt>
        <dd>{endpoint}</dd>
      </dl>
      <p>承認はこの操作にだけ有効です。別の操作には流用されません。</p>
      <form method="dialog">
        <button type="button" value="deny" autoFocus onClick={onDeny}>
          承認しない
        </button>
        <button type="button" value="approve" onClick={onApprove}>
          承認する
        </button>
      </form>
    </dialog>
  );
}
