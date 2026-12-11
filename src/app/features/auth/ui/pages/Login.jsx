import { useForm } from "react-hook-form";
import { Network, Cloud, FolderGit, Mail, Lock, LogIn } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const Login = () => {
  let {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onLoginSubmit,
    navigate,
  } = useAuth();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#141216] px-4 py-10 text-white">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-purple-900/10 blur-[130px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-900/10 blur-[130px]" />

        <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-purple-500/5 blur-[80px]" />
      </div>

      {/* Login Container */}
      <div className="relative z-10 w-full max-w-[430px]">
        {/* Login Card */}
        <div className="rounded-xl border border-white/[0.04] bg-[#1e1b20]/90 px-7 py-8 shadow-2xl shadow-black/30 sm:px-8">
          {/* Brand */}
          <div className="mb-7 flex flex-col items-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#9867e8] to-[#6339a5] shadow-lg shadow-purple-900/30">
              <Network size={25} strokeWidth={1.8} />
            </div>

            <h1 className="text-xl font-bold tracking-tight">Synthetix AI</h1>

            <p className="mt-1 text-xs text-gray-400">
              Sign in to your workspace
            </p>
          </div>

          {/* Social Login */}
          <div className="mb-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex h-10 items-center justify-center gap-2 rounded-md border border-white/5 bg-[#2a272c] text-xs font-semibold transition hover:bg-[#353139]"
            >
              <Cloud size={16} />
              GOOGLE
            </button>

            <button
              type="button"
              className="flex h-10 items-center justify-center gap-2 rounded-md border border-white/5 bg-[#2a272c] text-xs font-semibold transition hover:bg-[#353139]"
            >
              <FolderGit size={16} />
              GITHUB
            </button>
          </div>

          {/* Divider Text */}
          <div className="mb-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/5" />

            <span className="text-[10px] text-gray-400">
              or continue with email
            </span>

            <div className="h-px flex-1 bg-white/5" />
          </div>

          {/* Login Form */}
          <form
            onSubmit={handleSubmit(onLoginSubmit)}
            noValidate
            className="space-y-5"
          >
            {/* Email */}
            <div>
              <label className="mb-2 block text-[11px] font-semibold tracking-wide text-gray-300">
                EMAIL ADDRESS
              </label>

              <div
                className={`flex h-11 items-center rounded-md border bg-[#100e12] px-3 transition focus-within:border-purple-500 ${
                  errors.email ? "border-red-500" : "border-white/[0.08]"
                }`}
              >
                <Mail size={15} className="mr-3 text-gray-500" />

                <input
                  type="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                  {...register("email", {
                    required: "Email address is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                  className="h-full w-full bg-transparent text-xs text-white outline-none placeholder:text-gray-600"
                />
              </div>

              {errors.email && (
                <p className="mt-1.5 text-[11px] text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-[11px] font-semibold tracking-wide text-gray-300">
                  PASSWORD
                </label>

                <a
                  href="/forgot-password"
                  className="text-[11px] font-medium text-purple-300 transition hover:text-purple-200"
                >
                  Forgot password?
                </a>
              </div>

              <div
                className={`flex h-11 items-center rounded-md border bg-[#100e12] px-3 transition focus-within:border-purple-500 ${
                  errors.password ? "border-red-500" : "border-white/[0.08]"
                }`}
              >
                <Lock size={15} className="mr-3 text-gray-500" />

                <input
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must contain at least 8 characters",
                    },
                  })}
                  className="h-full w-full bg-transparent text-xs text-white outline-none placeholder:text-gray-600"
                />
              </div>

              {errors.password && (
                <p className="mt-1.5 text-[11px] text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2 pt-0.5">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="h-3.5 w-3.5 cursor-pointer rounded accent-purple-500"
              />

              <label className="cursor-pointer text-[11px] text-gray-400">
                Stay signed in
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#8054ce] to-[#6944a9] text-xs font-semibold text-white shadow-lg shadow-purple-900/20 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}

              <LogIn size={15} />
            </button>
          </form>

          {/* Sign Up */}
          <p className="mt-8 text-center text-xs text-gray-400">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="font-semibold text-purple-300 transition hover:text-purple-200 cursor-pointer"
            >
              Sign Up
            </span>
          </p>
        </div>

        {/* Footer */}
        <footer className="mt-5 text-center">
          <p className="text-[10px] text-gray-600">
            © 2024 Synthetix AI. Enterprise Intelligence Platforms.
          </p>

          <div className="mt-3 flex justify-center gap-5">
            <a
              href="#"
              className="text-[10px] text-gray-600 transition hover:text-gray-300"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-[10px] text-gray-600 transition hover:text-gray-300"
            >
              Terms of Service
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Login;
