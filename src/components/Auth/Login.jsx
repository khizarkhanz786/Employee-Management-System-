import { useState } from "react";


const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const SubmitHandler = (e) => {
        e.preventDefault();
       

        setEmail("");
        setPassword("");
    };

  return (
   <>

     <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 py-10 text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-80 w-80 rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 shadow-2xl shadow-indigo-950/40 lg:grid-cols-2">

        {/* Branding panel */}
        <section className="relative hidden min-h-[600px] flex-col justify-between overflow-hidden border-r border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-indigo-950 p-10 lg:flex">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/30">
              <svg
                className="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21h18M5 21V7l8-4v18m6 0V10l-6-3M8 10h2m-2 4h2m-2 4h2m6-5h1m-1 4h1" />
              </svg>
            </div>
            <div>
              <p className="font-bold tracking-tight text-white">
                EmployeeOS
              </p>
              <p className="text-xs text-zinc-400">
                Management System
              </p>
            </div>
          </div>

          <div>
            <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-indigo-300">
              HR WORKSPACE
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight">
              Your workforce,
              <br />
              <span className="text-indigo-400">
                all in one place.
              </span>
            </h1>

            <p className="mt-5 max-w-sm leading-7 text-zinc-400">
              Manage employee records, attendance,
              departments and HR operations from one
              centralized workspace.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-zinc-400">
                Employee Records
              </p>
              <p className="mt-2 font-semibold text-white">
                Centralized
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs text-zinc-400">
                HR Operations
              </p>
              <p className="mt-2 font-semibold text-white">
                Streamlined
              </p>
            </div>
          </div>
        </section>

        {/* Login panel */}
        <section className="flex flex-col justify-center bg-zinc-950/90 px-6 py-10 sm:px-10 lg:px-12">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 font-bold">
                E
              </div>
              <div>
                <p className="font-bold">EmployeeOS</p>
                <p className="text-xs text-zinc-400">
                  Management System
                </p>
              </div>
            </div>

            <div className="mb-8">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                <svg
                  className="h-7 w-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="10" width="14" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 118 0v3m-4 4v3" />
                </svg>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-white">
                Welcome back
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                Sign in to access your employee workspace.
              </p>
            </div>

            <form
             onSubmit={(e) => {
                SubmitHandler(e)
            }} 
            className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Work email
                </label>
                <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3.5 text-white outline-none transition placeholder:text-zinc-500 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Password
                </label>
                <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3.5 text-white outline-none transition placeholder:text-zinc-500 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:bg-indigo-500"
              >
                Sign in to workspace
              </button>
            </form>

            <div className="mt-8 flex items-center justify-center gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Employee Management System
            </div>
          </div>
        </section>
      </div>
    </main>
   </>
  )
}

export default Login