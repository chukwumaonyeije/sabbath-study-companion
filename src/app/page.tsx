import { redirect } from "next/navigation";
import { auth, currentUser } from "@clerk/nextjs/server";
import HomePageClient from "@/components/HomePageClient";
import { isAllowedEmail } from "@/lib/auth/owner";

export default async function HomePage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress ?? null;

  if (!isAllowedEmail(email)) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-slate-100">
        <div className="w-full max-w-xl rounded-2xl border border-amber-900/40 bg-slate-900/90 p-8 text-center shadow-2xl shadow-slate-950/60">
          <p className="text-sm font-semibold tracking-wide text-amber-400">
            Sabbath Study Companion
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-50">
            Access is currently limited
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            This app is configured for approved accounts only while usage
            controls are being rolled out.
          </p>
          <p className="mt-3 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-400">
            Signed in as: {email ?? "Unknown email"}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Add your account email to <code>OWNER_EMAILS</code> for unlimited
            owner access, or <code>ALLOWED_EMAILS</code> for a rate-limited beta
            account.
          </p>
        </div>
      </main>
    );
  }

  return <HomePageClient />;
}
