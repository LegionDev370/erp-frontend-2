import { GraduationCap } from "lucide-react";

const SIZE_CLASSES = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-10 w-10",
} as const;

/** Rangi `currentColor`: tugma ichida oq, boshqa joyda matn rangini oladi */
const Spinner = ({
  className = "",
  strokeWidth = 3,
}: {
  className?: string;
  strokeWidth?: number;
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`animate-spin ${className}`}
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className="opacity-20"
    />
    <path
      d="M22 12a10 10 0 0 0-10-10"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

interface LoaderProps {
  size?: keyof typeof SIZE_CLASSES;
  /** Spinner yonida ko'rinadigan matn, masalan "Saqlanmoqda..." */
  label?: string;
  /** Butun ekranni egallaydigan sahifa loaderi (masalan route guard'larda) */
  fullScreen?: boolean;
  className?: string;
}

const Loader = ({
  size = "sm",
  label,
  fullScreen = false,
  className = "",
}: LoaderProps) => {
  if (fullScreen) {
    return (
      <div
        role="status"
        className="flex h-screen w-full flex-col items-center justify-center gap-4 bg-slate-50"
      >
        <div className="relative flex h-16 w-16 items-center justify-center">
          <Spinner
            strokeWidth={1.5}
            className="absolute inset-0 h-16 w-16 text-indigo-600"
          />
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lg shadow-indigo-500/25">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
        </div>
        <p className="text-sm font-medium text-slate-500">
          {label ?? "Yuklanmoqda..."}
        </p>
      </div>
    );
  }

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <Spinner className={SIZE_CLASSES[size]} />
      {label ? (
        <span>{label}</span>
      ) : (
        <span className="sr-only">Yuklanmoqda...</span>
      )}
    </span>
  );
};

export default Loader;
