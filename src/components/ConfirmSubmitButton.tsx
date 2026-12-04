"use client";

// A submit button that asks "are you sure?" first. Used for deletes, which can't be undone.
export function ConfirmSubmitButton({
  message,
  children,
}: {
  message: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      className="text-red-600 underline dark:text-red-400"
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
