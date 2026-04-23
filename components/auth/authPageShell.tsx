import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

interface AuthPageShellProps {
  title: string;
  description: string;
  children: ReactNode;
  footerText: string;
  footerLinkHref: string;
  footerLinkLabel: string;
}

export default function AuthPageShell({
  title,
  description,
  children,
  footerText,
  footerLinkHref,
  footerLinkLabel,
}: AuthPageShellProps) {
  return (
    <main className="min-h-screen bg-[#f5f6fb] text-slate-900">
      <div className="flex min-h-screen">
        <section className="flex w-full max-w-[56rem] flex-col justify-center bg-white px-10 py-12 shadow-[0_0_40px_rgba(15,23,42,0.04)]">
          <div className="mx-auto w-full max-w-xl">
            <div className="mb-8">
              <p className="mb-2 text-sm font-medium text-slate-500">Boxful</p>
              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
              <p className="mt-3 text-base text-slate-500">{description}</p>
            </div>

            {children}

            <p className="mt-6 text-sm text-slate-500">
              {footerText}{' '}
              <Link href={footerLinkHref} className="font-medium text-indigo-600 underline-offset-4 hover:underline">
                {footerLinkLabel}
              </Link>
            </p>
          </div>
        </section>

        <aside className="relative hidden flex-1 overflow-hidden bg-slate-950 xl:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.35),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.24),_transparent_30%),linear-gradient(180deg,_rgba(15,23,42,0.96),_rgba(15,23,42,0.86))]" />
          <div className="relative flex h-full w-full flex-col justify-between p-12 text-white">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/60">Boxful</p>
              <h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight">
                Gestiona tus pedidos con una experiencia clara y confiable.
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-white/70">
                Accede a tu cuenta, revisa tu actividad reciente y administra tu operación desde un solo lugar.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-[28rem] rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
                <Image
                  src="/auth-placeholder.svg"
                  alt="Vista previa ilustrativa de la plataforma"
                  width={960}
                  height={720}
                  className="h-auto w-full rounded-[1.5rem] object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
