import { useEffect, useRef } from "react";
import styles from "./ChatDialog.module.css";

function ChatDialog({ src, onClose }: { src: string | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (src && !dialog.open) dialog.showModal();
    if (!src && dialog.open) dialog.close();
  }, [src]);

  useEffect(() => {
    if (!src) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [src]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Переписка клиента с тренером"

      onClose={onClose}
      // При клике по подложке браузер передаёт сам dialog как цель события.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label="Закрыть"
      >
        ✕
      </button>
      {src && (
        <img
          key={src}
          src={src}
          alt="Скриншот переписки клиента с тренером"
          className={styles.image}
        />
      )}
    </dialog>
  );
}

export default ChatDialog;
