"use client"

import { useEffect, useRef } from "react"
import { Mail, Linkedin, Github, Phone } from "lucide-react"

export function ContactSection() {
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
      id="contact"
      ref={sectionRef}
      className="relative px-6 py-28 lg:py-36"
    >
      <div className="mx-auto max-w-2xl text-center">
        {/* Crimson accent lines */}
        <div
          data-animate
          className="mb-10 flex items-center justify-center gap-6 opacity-0"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-crimson/60" />
          <span className="font-heading text-sm font-medium uppercase tracking-widest text-crimson-light">
            Contact
          </span>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-crimson/60" />
        </div>

        <h2
          data-animate
          className="font-heading mb-6 text-3xl font-bold text-foreground opacity-0 animation-delay-200 sm:text-4xl"
        >
          {"Let's connect."}
        </h2>

        <p
          data-animate
          className="mb-12 text-base leading-relaxed text-muted-foreground opacity-0 animation-delay-400"
        >
          Interested in collaborating or have a project in mind? I am open to
          opportunities in AI, Data Science, and intelligent system development.
        </p>

        {/* Contact details */}
        <div
          data-animate
          className="mb-10 flex flex-col items-center gap-4 opacity-0 animation-delay-600 sm:flex-row sm:justify-center sm:gap-8"
        >
          <a
            href="mailto:bertinx777@gmail.com"
            className="glass group flex items-center gap-3 rounded-xl px-5 py-3 transition-all duration-300 hover:border-crimson/30 hover:shadow-lg hover:shadow-crimson-glow/20"
          >
            <Mail className="h-5 w-5 text-crimson-light" />
            <span className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              bertinx777@gmail.com
            </span>
          </a>
          <a
            href="tel:+919043401873"
            className="glass group flex items-center gap-3 rounded-xl px-5 py-3 transition-all duration-300 hover:border-crimson/30 hover:shadow-lg hover:shadow-crimson-glow/20"
          >
            <Phone className="h-5 w-5 text-crimson-light" />
            <span className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              +91 9043401873
            </span>
          </a>
        </div>

        {/* Social links */}
        <div
          data-animate
          className="flex items-center justify-center gap-6 opacity-0 animation-delay-600"
        >
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="glass group flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-300 hover:border-crimson/30 hover:shadow-lg hover:shadow-crimson-glow/20"
            aria-label="LinkedIn profile"
          >
            <Linkedin className="h-5 w-5 text-muted-foreground transition-colors duration-300 group-hover:text-crimson-light" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="glass group flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-300 hover:border-crimson/30 hover:shadow-lg hover:shadow-crimson-glow/20"
            aria-label="GitHub profile"
          >
            <Github className="h-5 w-5 text-muted-foreground transition-colors duration-300 group-hover:text-crimson-light" />
          </a>
        </div>

        {/* CTA button */}
        <div
          data-animate
          className="mt-10 opacity-0 animation-delay-800"
        >
          <a
            href="mailto:bertinx777@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg bg-crimson px-8 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-crimson-light hover:shadow-lg hover:shadow-crimson-glow/30"
          >
            <Mail className="h-4 w-4" />
            Send a Message
          </a>
        </div>
      </div>
    </section>
  )
}
