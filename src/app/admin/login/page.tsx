import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { signInAction } from "@/lib/actions/admin";
import { isAdmin } from "@/lib/cms/auth";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export const instant = false;

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdmin()) redirect("/admin");
  const { error } = await searchParams;
  const hasConfiguredPassword = Boolean(process.env.ADMIN_PASSWORD);

  return (
    <main className="flex min-h-svh items-center justify-center bg-navy-deep px-5 py-12 text-ivory">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/50 transition-colors hover:text-gold"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to the website
        </Link>

        <div className="mt-8 border border-ivory/15 bg-navy/60 p-7 backdrop-blur-sm">
          <span className="inline-flex size-10 items-center justify-center rounded-full border border-gold/40 text-gold">
            <LockKeyhole className="size-4" aria-hidden="true" />
          </span>
          <h1 className="mt-5 font-serif text-3xl tracking-[-0.01em]">Qamar admin</h1>
          <p className="mt-2 text-sm leading-relaxed text-ivory/55">
            Sign in to manage residences, copy and enquiries.
          </p>

          <form action={signInAction} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="password"
                className="text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-ivory/55"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="mt-2 h-11 w-full border-0 border-b border-ivory/20 bg-transparent px-0 text-sm text-ivory outline-none transition-colors placeholder:text-ivory/40 focus:border-gold"
                placeholder="Enter the admin password"
              />
            </div>

            {error ? (
              <p role="alert" className="border border-[#e6a596]/30 px-3 py-2 text-xs text-[#e6a596]">
                That password was not recognised. Try again.
              </p>
            ) : null}

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center bg-gold text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy-deep transition-colors hover:bg-ivory"
            >
              Sign in
            </button>
          </form>

          {!hasConfiguredPassword ? (
            <p className="mt-5 border-t border-ivory/10 pt-4 text-[0.68rem] leading-relaxed text-ivory/45">
              Preview mode. The default password is <span className="text-ivory/75">qamar-admin</span>.
              Set <code className="text-gold">ADMIN_PASSWORD</code> in <code>.env.local</code> before
              launch.
            </p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
