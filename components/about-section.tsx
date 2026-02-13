"use client"

import { useEffect, useRef } from "react"

export function AboutSection() {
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
      id="about"
      ref={sectionRef}
      className="relative px-6 py-28 lg:py-36"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section label */}
        <div data-animate className="mb-4 flex items-center gap-3 opacity-0">
          <div className="h-px w-10 bg-crimson" />
          <span className="font-heading text-sm font-medium uppercase tracking-widest text-crimson-light">
            About
          </span>
        </div>

        <h2
          data-animate
          className="font-heading mb-10 text-3xl font-bold text-foreground opacity-0 animation-delay-200 sm:text-4xl"
        >
          Building intelligent systems from the ground up.
        </h2>

        <div
          data-animate
          className="glass rounded-2xl p-8 opacity-0 animation-delay-400 lg:p-12"
        >
          <p className="text-base leading-relaxed text-muted-foreground">
            I am a Data Science and AI professional with deep expertise in
            developing, evaluating, and deploying machine learning models that
            solve real-world challenges. My work spans the full lifecycle of data
            science projects, from data preprocessing and feature engineering to
            model optimization and system integration.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            With a strong foundation in statistical analysis and a practical
            approach to engineering, I build end-to-end intelligent systems that
            are not only analytically robust but also production-ready. My focus
            is on delivering measurable impact through scalable, data-driven
            solutions.
          </p>

          {/* Accent line */}
          <div className="mt-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-crimson/40 to-transparent" />
            <span className="text-xs text-muted-foreground/60">
              Data Science &middot; ML Engineering &middot; System Design
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-crimson/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
