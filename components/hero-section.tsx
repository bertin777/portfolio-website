"use client"

import { useEffect, useRef } from "react"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll("[data-animate]")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson-glow/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-crimson-glow/5 blur-[100px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-crimson-glow/5 blur-[100px]" />
      </div>

      <div className="relative z-10 text-center">
        {/* Name */}
        <div data-animate className="opacity-0">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-crimson-light">
            AI & Data Science Engineer
          </p>
          <h1 className="font-heading text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
            ARUL
          </h1>
          <h1 className="font-heading mt-2 text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-crimson-light to-crimson bg-clip-text text-transparent">
              BERTIN
            </span>
          </h1>

          {/* Mirror reflection */}
          <div
            aria-hidden="true"
            className="mt-1 select-none"
            style={{
              transform: "scaleY(-1)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 60%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 60%)",
            }}
          >
            <h1 className="font-heading text-5xl font-bold tracking-tight text-foreground/20 sm:text-7xl lg:text-8xl">
              ARUL
            </h1>
            <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
              <span className="bg-gradient-to-r from-crimson-light/20 to-crimson/20 bg-clip-text text-transparent">
                BERTIN
              </span>
            </h1>
          </div>
        </div>

        {/* Tagline */}
        <p
          data-animate
          className="mx-auto mt-10 max-w-xl text-lg text-muted-foreground opacity-0 animation-delay-200"
        >
          Transforming data into intelligent digital systems.
        </p>

        {/* Summary */}
        <p
          data-animate
          className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground/70 opacity-0 animation-delay-400"
        >
          Specializing in Machine Learning, intelligent system development,
          real-world problem solving, and scalable data-driven applications.
        </p>

        {/* CTA */}
        <div
          data-animate
          className="mt-10 flex items-center justify-center gap-4 opacity-0 animation-delay-600"
        >
          <a
            href="#projects"
            className="rounded-lg bg-crimson px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-crimson-light hover:shadow-lg hover:shadow-crimson-glow/30"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-crimson/40 hover:text-crimson-light"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          data-animate
          className="mt-20 flex justify-center opacity-0 animation-delay-800"
        >
          <div className="flex h-8 w-5 items-start justify-center rounded-full border border-muted-foreground/30 p-1">
            <div className="h-2 w-1 animate-bounce rounded-full bg-crimson-light" />
          </div>
        </div>
      </div>
    </section>
  )
}
