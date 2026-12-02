import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface LoginFormValues {
  username: string;
  password: string;
  rememberMe: boolean;
}

const ROLE_BADGES = [
  "SUPER_ADMIN",
  "BRANCH_MANAGER",
  "ADMIN",
  "TEACHER",
  "SALES_MANAGER",
  "ACCOUNTANT",
] as const;

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotHelp, setShowForgotHelp] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({});

  const onSubmit = async (data: LoginFormValues) => {};

  return (
    <div className="min-h-screen w-full flex bg-white">
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] relative overflow-hidden bg-[#090D16] text-white flex-col justify-between p-12 xl:p-16">
        {/* Arxitektura setkasi va nur effektlari */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 h-[460px] w-[460px] rounded-full bg-indigo-600/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[120px]"
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lg shadow-indigo-500/25 ring-1 ring-white/15">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-white">
                  EduCore
                </span>
                <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-300 ring-1 ring-inset ring-indigo-400/25">
                  ERP
                </span>
              </div>
              <p className="text-xs text-slate-400">
                O&apos;quv markazni boshqarish platformasi
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3.5 py-1.5 text-xs text-slate-300 ring-1 ring-white/10 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Tizim barqaror ishlamoqda
          </div>
        </div>

        {/* Markaziy kontent va vizual kartochkalar */}
        <div className="relative z-10 my-auto py-10 max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/25 mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            Yagona boshqaruv ekotizimi
          </div>

          <h1 className="text-3xl xl:text-4xl font-bold tracking-tight text-white leading-[1.22]">
            Filiallar, o&apos;quv jarayoni va jamoani bir joydan boshqaring.
          </h1>
          <p className="mt-4 text-sm xl:text-base text-slate-400 leading-relaxed">
            Talabalar davomati, guruhlar jadvali, xodimlar samaradorligi hamda
            moliyaviy hisobotlar real vaqt rejimida nazorat ostida.
          </p>

          {/* Ko'rsatkichlar vitrinasi */}
          <div className="mt-9 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
                  <Users className="h-4.5 w-4.5" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  +14.2%
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold tracking-tight text-white">
                1,480+
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Faol tahsil olayotgan talabalar
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <Building2 className="h-4.5 w-4.5" />
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Multi-branch
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold tracking-tight text-white">
                98.4%
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                Guruhlar o&apos;zlashtirish va davomat nazorati
              </p>
            </div>
          </div>

          {/* Rollar ro'yxati */}
          <div className="mt-6 rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-3">
              <CheckCircle2 className="h-4 w-4 text-indigo-400" />
              Rolga asoslangan xavfsiz ruxsatlar tizimi (RBAC)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ROLE_BADGES.map((role) => (
                <span
                  key={role}
                  className="rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-300 ring-1 ring-inset ring-white/10"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Pastki xavfsizlik eslatmasi */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-6 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Himoyalangan korporativ kirish</span>
          </div>
          <span>&copy; {new Date().getFullYear()} EduCore ERP</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-24 bg-slate-50/50 lg:bg-white">
        <div className="flex items-center justify-between lg:justify-end">
          <div className="flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold text-slate-900">
                EduCore
              </span>
              <span className="ml-1.5 rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600">
                ERP
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            <Lock className="h-3 w-3 text-slate-500" />
            Xodimlar portali
          </span>
        </div>

        <div className="w-full max-w-[420px] mx-auto my-auto py-8">
          <div className="rounded-2xl bg-white p-7 sm:p-8 shadow-xl shadow-slate-200/60 ring-1 ring-slate-200/80 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none lg:ring-0">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900">
                Xush kelibsiz
              </h2>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                Boshqaruv paneliga o&apos;tish uchun o&apos;zingizga
                biriktirilgan{" "}
                <span className="font-medium text-slate-700">username</span> va{" "}
                <span className="font-medium text-slate-700">parol</span>ni
                kiriting.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Username
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="h-4.5 w-4.5" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Masalan: emp_admin"
                    aria-invalid={errors.username ? "true" : "false"}
                    {...register("username", {
                      required: "Username kiritilishi shart",
                      minLength: {
                        value: 3,
                        message: "Username kamida 3 ta belgidan iborat bo'lsin",
                      },
                      maxLength: {
                        value: 20,
                        message: "Username 20 ta belgidan oshmasligi kerak",
                      },
                    })}
                    className={`block w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition duration-150 focus:outline-none focus:ring-4 ${
                      errors.username
                        ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/15"
                        : "border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/15"
                    }`}
                  />
                </div>
                {errors.username && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Parol
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowForgotHelp((prev) => !prev)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    Parolni unutdingizmi?
                  </button>
                </div>

                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Lock className="h-4.5 w-4.5" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    aria-invalid={errors.password ? "true" : "false"}
                    {...register("password", {
                      required: "Parol kiritilishi shart",
                      minLength: {
                        value: 4,
                        message: "Parol kamida 4 ta belgidan iborat bo'lsin",
                      },
                    })}
                    className={`block w-full rounded-xl border bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition duration-150 focus:outline-none focus:ring-4 ${
                      errors.password
                        ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/15"
                        : "border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/15"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <Eye className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.password.message}
                  </p>
                )}

                {showForgotHelp && (
                  <div className="mt-2.5 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3 text-xs text-slate-600 leading-relaxed">
                    Xodimlar uchun login va parol tizim administratori tomonidan
                    yaratiladi. Parolni yangilash uchun{" "}
                    <span className="font-semibold text-indigo-700">
                      Super Admin
                    </span>{" "}
                    yoki filial rahbariga murojaat qiling.
                  </div>
                )}
              </div>

              {/* Eslab qolish */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="inline-flex items-center gap-2.5 select-none cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("rememberMe")}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600/25 accent-indigo-600"
                  />
                  <span className="text-sm text-slate-600">
                    Sessiyani eslab qolish
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all duration-150 hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-600/25 active:scale-[0.99] disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    <span>Tekshirilmoqda...</span>
                  </>
                ) : (
                  <>
                    <span>Tizimga kirish</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
        <div className="text-center text-xs text-slate-400">
          Muammo yuzaga kelsa, texnik bo&apos;lim bilan bog&apos;laning &bull;{" "}
          <span className="font-mono text-slate-500">v1.0.0</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
