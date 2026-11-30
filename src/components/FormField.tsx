import { useId, type ComponentProps } from "react";

const states = {
  default: "border-control text-ink hover:border-ink",
  error: "border border-danger text-ink",
  disabled: "cursor-not-allowed border border-line text-ink-muted",
};

type FormFieldProps = Omit<ComponentProps<"input">, "className" | "size"> & {
  /** Підпис над полем */
  label: string;
  /** Початкове значення поля */
  defaultValue?: string;
  /** Підказка в порожньому полі */
  placeholder?: string;
  /** Показати помилку */
  error?: boolean;
  /** Текст помилки під полем */
  errorText?: string;
  /** Вимкнене поле */
  disabled?: boolean;
};

/** Текстове поле з підписом і повідомленням про помилку. */
export function FormField({
  label,
  error = false,
  errorText = "Check this field.",
  disabled = false,
  id,
  type = "text",
  "aria-describedby": describedBy,
  ...inputProps
}: FormFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  // Вимкнене поле не можна виправити, тому помилку на ньому не показуємо
  const showError = error && !disabled;
  const state = disabled ? "disabled" : showError ? "error" : "default";

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={inputId}
        className={`text-caption ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      <input
        {...inputProps}
        id={inputId}
        type={type}
        disabled={disabled}
        aria-invalid={showError || undefined}
        aria-describedby={
          [describedBy, showError ? errorId : undefined].filter(Boolean).join(" ") ||
          undefined
        }
        className={`w-full rounded-control bg-surface px-6 py-3 text-body transition duration-150 placeholder:text-ink-muted motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-accent ${states[state]}`}
      />
      {showError && (
        <p id={errorId} className="flex items-center gap-2 text-caption text-danger">
          <ErrorIcon />
          {errorText}
        </p>
      )}
    </div>
  );
}

function ErrorIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-4 shrink-0"
    >
      <circle cx="8" cy="8" r="7" />
      <path d="M8 4.5v4M8 11.5v.01" />
    </svg>
  );
}
