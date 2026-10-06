"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroBackgroundImage } from "./HeroBackgroundImage";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  return (
    <section ref={sectionRef} className="home-hero relative isolate overflow-hidden bg-[#101a21] text-white">
      <HeroBackgroundImage scrollTargetRef={sectionRef} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1220]/95 via-[#0b1220]/75 to-[#0b1220]/30" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 md:grid-cols-[1.35fr_0.65fr] md:gap-16 md:py-24 lg:px-12">
        <div className="max-w-2xl">
          <p className="mb-6 text-xs uppercase tracking-[0.24em] text-[#e2cda0]">Grounded spiritual education</p>
          <h1 className="font-[var(--font-display)] text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">The Opaline Owl</h1>
          <p className="mt-6 font-[var(--font-display)] text-2xl leading-snug text-[#e9dfcc] sm:text-3xl">A little curiosity.<br />A deeper connection.</p>
          <p className="mt-6 max-w-lg text-base leading-8 text-slate-200 sm:text-lg">Explore intuition, meaningful rituals, and the wisdom of the natural world. Find practices that feel like your own.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/courses" className="hero-primary inline-flex min-h-12 items-center justify-center gap-6 rounded-full bg-[#e2cda0] px-7 py-3 text-sm font-semibold text-[#17202b] transition-colors hover:bg-[#f0dfbb]">Explore The Journey <span aria-hidden>↗</span></Link>
            <Link href="/resources" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 text-sm text-white transition-colors hover:bg-white/10">Find free resources</Link>
          </div>
          <p className="mt-7 text-sm text-slate-300">Awareness · Nature · Inner wisdom</p>
        </div>
        <figure className="mx-auto w-full max-w-[280px] md:max-w-[340px]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-[10rem] rounded-b-2xl border border-[#e2cda0]/40 shadow-2xl">
            <Image src="/images/portait.jpg" alt="Jenny Nunez, founder of The Opaline Owl" fill priority sizes="(max-width: 767px) 280px, 340px" className="object-cover" />
          </div>
          <figcaption className="mt-5 text-center">
            <p className="font-[var(--font-display)] text-xl">Jenny Nunez</p>
            <p className="mt-1 text-sm text-[#e2cda0]">Eclectic Witch &amp; Your Guide</p>
            <Link href="/about" className="mt-3 inline-block py-2 text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Meet Jenny <span aria-hidden>→</span></Link>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
