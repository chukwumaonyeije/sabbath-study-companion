import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/60">
        <div className="mb-6 text-center">
          <p className="text-sm font-semibold tracking-wide text-amber-400">
            Sabbath Study Companion
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-50">
            Sign in to continue
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Owner-approved access keeps the OpenAI-powered reflection tools
            private across your desktop and mobile devices.
          </p>
        </div>

        <SignIn
          path="/sign-in"
          signUpUrl="/sign-up"
          forceRedirectUrl="/"
          appearance={{
            elements: {
              card: "shadow-none bg-transparent border-0",
              rootBox: "w-full",
            },
          }}
        />
      </div>
    </main>
  );
}
