import { User, Mail, Lock, Sparkles, Network } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const Register = () => {
  let {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onRegisterSubmit,
    strength,
    strengthText,
    navigate,
  } = useAuth();

  return (
    <div className="min-h-screen bg-[#141216] text-white flex flex-col">
      <main className="flex flex-1 min-h-0">
        {/* LEFT SECTION */}
        <section className="relative hidden lg:flex w-[40%] min-h-[calc(100vh-65px)] flex-col justify-between overflow-hidden border-r border-white/5 px-10 py-7">
          {/* Background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,#263b60_0%,#101c38_45%,#10111d_100%)]" />

          {/* AI Background Effects */}
          <div className="absolute inset-0 opacity-60">
            <div className="absolute -left-20 top-[18%] h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="absolute right-0 top-[35%] h-[350px] w-[350px] rounded-full bg-purple-500/20 blur-[100px]" />
            <div className="absolute bottom-0 left-0 h-[300px] w-full bg-gradient-to-t from-[#111321] to-transparent" />
          </div>

          {/* Network Lines */}
          <div className="absolute inset-0 overflow-hidden opacity-30">
            <svg
              viewBox="0 0 500 800"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full"
            >
              {Array.from({ length: 22 }).map((_, i) => (
                <path
                  key={i}
                  d={`M ${i * 28 - 100} 0 Q ${100 + i * 10} 300 ${i * 25 - 100} 800`}
                  fill="none"
                  stroke="#91b6e8"
                  strokeWidth="1"
                  opacity=".55"
                />
              ))}

              {Array.from({ length: 18 }).map((_, i) => (
                <path
                  key={i}
                  d={`M 0 ${250 + i * 20} Q 250 ${150 + i * 18} 500 ${100 + i * 28}`}
                  fill="none"
                  stroke="#8aa6dc"
                  strokeWidth="1"
                  opacity=".45"
                />
              ))}

              {Array.from({ length: 35 }).map((_, i) => (
                <circle
                  key={i}
                  cx={(i * 73) % 500}
                  cy={(i * 113) % 800}
                  r="2"
                  fill="#c4a8ff"
                />
              ))}
            </svg>
          </div>

          {/* Brand */}
          <div className="relative z-10">
            <h2 className="text-sm font-bold">Synthetix AI</h2>
          </div>

          {/* Marketing Content */}
          <div className="relative z-10 mb-5 max-w-[430px]">
            <div className="mb-4 flex items-center gap-2 text-[10px] font-semibold tracking-[2px] text-purple-200">
              <Sparkles size={16} />
              NEXT-GEN INTELLIGENCE
            </div>

            <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight">
              Accelerate your team's
              <br />
              intelligence.
            </h1>

            <p className="max-w-[380px] text-sm leading-6 text-gray-300">
              Connect your enterprise data to our specialized AI models and
              unlock unparalleled strategic insights in seconds.
            </p>

            {/* Statistics */}
            <div className="mt-10 flex gap-10">
              <div>
                <h3 className="text-xl font-bold">99.9%</h3>
                <p className="text-[10px] text-gray-400">Uptime SLA</p>
              </div>

              <div>
                <h3 className="text-xl font-bold">ISO</h3>
                <p className="text-[10px] text-gray-400">27001 Certified</p>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT SECTION */}
        <section className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-[480px]">
            {/* Mobile Brand */}
            <div className="mb-12 lg:hidden">
              <h2 className="text-lg font-bold">Synthetix AI</h2>
            </div>

            {/* Heading */}
            <div className="mb-7">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Create your account
              </h1>

              <p className="mt-2 text-sm text-gray-400">
                Experience the future of collaborative data intelligence.
              </p>
            </div>

            {/* REGISTER FORM */}
            <form
              onSubmit={handleSubmit(onRegisterSubmit)}
              noValidate
              className="space-y-5"
            >
              {/* FULL NAME */}
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Full Name
                </label>

                <div
                  className={`flex h-12 items-center gap-4 rounded-lg border bg-[#201c21] px-4 transition focus-within:border-purple-400 ${
                    errors.fullName ? "border-red-500" : "border-[#39343c]"
                  }`}
                >
                  <User size={17} className="text-gray-500" />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    {...register("fullName", {
                      required: "Full name is required",
                      minLength: {
                        value: 3,
                        message: "Name must be at least 3 characters",
                      },
                    })}
                    className="h-full w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Email Address
                </label>

                <div
                  className={`flex h-12 items-center gap-4 rounded-lg border bg-[#201c21] px-4 transition focus-within:border-purple-400 ${
                    errors.email ? "border-red-500" : "border-[#39343c]"
                  }`}
                >
                  <Mail size={17} className="text-gray-500" />

                  <input
                    type="email"
                    placeholder="name@company.com"
                    {...register("email", {
                      required: "Email address is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address",
                      },
                    })}
                    className="h-full w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
                  />
                </div>

                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Password
                </label>

                <div
                  className={`flex h-12 items-center gap-4 rounded-lg border bg-[#201c21] px-4 transition focus-within:border-purple-400 ${
                    errors.password ? "border-red-500" : "border-[#39343c]"
                  }`}
                >
                  <Lock size={17} className="text-gray-500" />

                  <input
                    type="password"
                    placeholder="••••••••"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 8,
                        message: "Password must be at least 8 characters",
                      },
                      validate: {
                        uppercase: (value) =>
                          /[A-Z]/.test(value) ||
                          "Include at least one uppercase letter",
                        number: (value) =>
                          /[0-9]/.test(value) || "Include at least one number",
                      },
                    })}
                    className="h-full w-full bg-transparent text-sm outline-none placeholder:text-gray-600"
                  />
                </div>

                {/* PASSWORD STRENGTH */}
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className={`h-[3px] flex-1 rounded-full transition ${
                        strength >= item
                          ? strength <= 1
                            ? "bg-red-500"
                            : strength <= 2
                              ? "bg-yellow-500"
                              : "bg-purple-400"
                          : "bg-[#39343c]"
                      }`}
                    />
                  ))}
                </div>

                <p className="mt-1 text-[11px] text-purple-300">
                  {strengthText[strength]}
                </p>

                {errors.password && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* TERMS AND CONDITIONS */}
              <div>
                <div className="flex items-start gap-3 pt-1">
                  <input
                    type="checkbox"
                    {...register("agree", {
                      required: "You must accept the Terms of Service",
                    })}
                    className="mt-0.5 h-4 w-4 cursor-pointer accent-purple-500"
                  />

                  <p className="text-xs leading-5 text-gray-300">
                    I agree to the{" "}
                    <a href="#" className="text-purple-300 hover:underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-purple-300 hover:underline">
                      Privacy Policy.
                    </a>
                  </p>
                </div>

                {errors.agree && (
                  <p className="mt-1 text-xs text-red-400">
                    {errors.agree.message}
                  </p>
                )}
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-lg bg-gradient-to-r from-[#8862d3] to-[#c4a0f3] text-sm font-bold text-[#17111f] shadow-lg shadow-purple-900/20 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            {/* DIVIDER */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-[#302c33]" />

              <span className="text-[10px] tracking-widest text-gray-600">
                OR CONTINUE WITH
              </span>

              <div className="h-px flex-1 bg-[#302c33]" />
            </div>

            {/* SOCIAL LOGIN */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="flex h-12 items-center justify-center gap-2 rounded-lg border border-[#39343c] text-sm font-medium transition hover:bg-white/5"
              >
                <span>🌐</span>
                Google
              </button>

              <button
                type="button"
                className="flex h-12 items-center justify-center gap-2 rounded-lg border border-[#39343c] text-sm font-medium transition hover:bg-white/5"
              >
                <Network size={16} />
                SSO
              </button>
            </div>

            {/* LOGIN LINK */}
            <p className="mt-10 text-center text-sm text-gray-300">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/")}
                className="font-semibold text-purple-300 hover:text-purple-200 cursor-pointer"
              >
                Log In
              </span>
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/5 px-6 py-5 text-[10px] text-gray-400 sm:flex-row sm:px-8">
        <h2 className="text-sm font-bold text-white">Synthetix AI</h2>

        <div className="flex flex-wrap justify-center gap-5">
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white">
            Security
          </a>
          <a href="#" className="hover:text-white">
            System Status
          </a>
        </div>

        <p>© 2024 Synthetix AI. Enterprise Intelligence Platforms.</p>
      </footer>
    </div>
  );
};

export default Register;
