'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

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
  const carouselImages = ['/carousel1.jpg', '/carousel2.jpg', '/carousel3.jpg'];
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveImageIndex((currentIndex) => (currentIndex + 1) % carouselImages.length);
    }, 10_000);

    return () => window.clearInterval(intervalId);
  }, [carouselImages.length]);

  return (
    <main className="ui-page">
      <div className="ui-split-layout">
        <section className="flex w-full max-w-[56rem] flex-col justify-center ui-panel px-10 py-12 shadow-[0_0_40px_rgba(15,23,42,0.04)]">
          <div className="mx-auto w-full max-w-xl">
            <div className="mb-8">
              <h1 className="ui-title">{title}</h1>
              <p className="ui-subtitle mt-3">{description}</p>
            </div>

            {children}

            <p className="mt-6 text-sm text-text-secondary">
              {footerText}{' '}
              <Link href={footerLinkHref} className="ui-link-accent">
                {footerLinkLabel}
              </Link>
            </p>
          </div>
        </section>

        <aside className="relative hidden flex-1 overflow-hidden bg-slate-950 xl:flex">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.35),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.24),_transparent_30%),linear-gradient(180deg,_rgba(15,23,42,0.96),_rgba(15,23,42,0.86))]" />
          <div className="relative flex h-full w-full flex-col justify-between p-12 text-white">
            <div>
              <div className="flex flex-row gap-4">
                <Image src="/Iso.svg" alt="Logo" width={48} height={48} />
                <Image src="/Logo.svg" alt="Logo" width={82} height={82} />
              </div>
              <h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight">
                Gestiona tus pedidos con una experiencia clara y confiable.
              </h2>
              <p className="mt-4 max-w-md text-base leading-7 text-white/70">
                Accede a tu cuenta, revisa tu actividad reciente y administra tu operación desde un solo lugar.
              </p>
            </div>

            <div className="flex justify-center">
              <div className="w-full max-w-[28rem] rounded-card border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                  {carouselImages.map((image, index) => (
                    <Image
                      key={image}
                      src={image}
                      alt={`Vista previa ${index + 1} de la plataforma`}
                      fill
                      sizes="28rem"
                      className={[
                        'object-cover transition-opacity duration-700 ease-in-out',
                        index === activeImageIndex ? 'opacity-100' : 'opacity-0',
                      ].join(' ')}
                      priority={index === 0}
                    />
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-center gap-2">
                  {carouselImages.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      aria-label={`Mostrar imagen ${index + 1}`}
                      aria-pressed={index === activeImageIndex}
                      onClick={() => setActiveImageIndex(index)}
                      className={[
                        'h-2 rounded-full transition-all',
                        index === activeImageIndex ? 'w-8 bg-[#FF3401]' : 'w-2 bg-white',
                      ].join(' ')}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
