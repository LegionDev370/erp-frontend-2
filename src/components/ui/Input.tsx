import type { LucideIcon } from "lucide-react";
import { useId, type ComponentProps } from "react";

const BASE_CLASS =
  "block w-full rounded-xl border bg-white text-slate-900 shadow-xs placeholder:text-slate-400 transition duration-150 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60";

const stateClass = (hasError: boolean) =>
  hasError
    ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/15"
    : "border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10";

const FieldError = ({ id, message }: { id: string; message: string }) => (
  <p id={id} className="mt-1.5 text-xs font-medium text-rose-600">
    {message}
  </p>
);

type InputProps = Omit<ComponentProps<"input">, "size"> & {
  size?: "sm" | "md";
  icon?: LucideIcon;
  error?: string;
};

export const Input = ({
  size = "md",
  icon: Icon,
  error,
  id,
  className = "",
  type = "text",
  ...props
}: InputProps) => {
  const generatedId = useId();
  const inputId = id ?? `input-${generatedId}`;
  const errorId = `${inputId}-error`;

  const sizeClass =
    size === "sm"
      ? `py-2 text-xs ${Icon ? "pl-9 pr-3" : "px-3"}`
      : `py-2.5 text-sm ${Icon ? "pl-10 pr-3.5" : "px-3.5"}`;

  return (
    <div className={className}>
      <div className="group relative">
        {Icon && (
          <Icon
            className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-500 ${
              size === "sm" ? "left-3" : "left-3.5"
            }`}
          />
        )}
        <input
          id={inputId}
          type={type}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`${BASE_CLASS} ${sizeClass} ${stateClass(!!error)}`}
          {...props}
        />
      </div>
      {error && <FieldError id={errorId} message={error} />}
    </div>
  );
};

type TextareaProps = ComponentProps<"textarea"> & {
  error?: string;
};

export const Textarea = ({
  error,
  id,
  className = "",
  rows = 3,
  ...props
}: TextareaProps) => {
  const generatedId = useId();
  const textareaId = id ?? `textarea-${generatedId}`;
  const errorId = `${textareaId}-error`;

  return (
    <div className={className}>
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${BASE_CLASS} px-3.5 py-2.5 text-sm ${stateClass(!!error)}`}
        {...props}
      />
      {error && <FieldError id={errorId} message={error} />}
    </div>
  );
};

export default Input;
