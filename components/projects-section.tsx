"use client"

import { useEffect, useRef } from "react"
import { ArrowUpRight, Shield, Eye, Car } from "lucide-react"

const projects = [
  {
    title: "Accident Detection & Alert System Using IoT",
    icon: Car,
    problem:
      "Road accidents often go unreported for critical minutes, leading to delayed emergency response and higher fatality rates.",
    approach:
      "Designed a real-time detection system using IoT sensors to identify collision events and automatically trigger alert notifications to emergency services and pre-configured contacts.",
    technologies: ["IoT Sensors", "Arduino", "Python", "Real-time Processing"],
    outcome:
      "Enabled instant accident reporting with a fully automated alert pipeline, significantly reducing response time in simulated scenarios.",
  },
  {
    title: "Green Eye Community Monitoring Platform",
    icon: Eye,
    problem:
      "Communities lacked a centralized, data-driven platform for monitoring environmental and social indicators in real time.",
    approach:
      "Built a web-based monitoring dashboard using Python Flask, enabling data collection, aggregation, and visualization for community decision-making.",
    technologies: ["Python", "Flask", "SQLite", "HTML/CSS", "Chart.js"],
    outcome:
      "Delivered a functional community tool for data-driven oversight, supporting informed decisions on local environmental and social issues.",
  },
  {
    title: "Phishing Website Detection Using ML",
    icon: Shield,
    problem:
      "Phishing attacks continue to deceive users by mimicking legitimate websites, posing serious cybersecurity threats.",
    approach:
      "Developed a machine learning classification model using feature extraction from URL structures and website metadata, trained and evaluated with robust ML pipelines.",
    technologies: [
      "Python",
      "scikit-learn",
      "Random Forest",
      "Feature Engineering",
    ],
    outcome:
      "Achieved high detection accuracy with strong precision-recall metrics, demonstrating effective real-world applicability for cybersecurity defense.",
  },
]

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0]
  index: number
}) {
  const Icon = project.icon

  return (
    <div
      data-animate
      className={`border-glow group glass relative rounded-2xl p-8 opacity-0 transition-all duration-500 hover:shadow-xl hover:shadow-crimson-glow/15 lg:p-10 animation-delay-${(index + 2) * 200}`}
    >
      {/* Project number accent */}
      <div className="absolute right-8 top-8 font-heading text-6xl font-bold text-foreground/[0.03]">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Icon & Title */}
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-crimson/10 text-crimson-light">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-foreground">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-4">
        <div>
          <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-crimson-light">
            Problem
          </h4>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.problem}
          </p>
        </div>
        <div>
          <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-crimson-light">
            Approach
          </h4>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.approach}
          </p>
        </div>
        <div>
          <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-crimson-light">
            Outcome
          </h4>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {project.outcome}
          </p>
        </div>
      </div>

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-crimson/10 px-3 py-1 text-xs font-medium text-crimson-light"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Hover arrow */}
      <div className="absolute bottom-8 right-8 text-muted-foreground/30 transition-all duration-300 group-hover:text-crimson-light">
        <ArrowUpRight className="h-5 w-5" />
      </div>
    </div>
  )
}

export function ProjectsSection() {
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
      { threshold: 0.05 }
    )

    const elements = sectionRef.current?.querySelectorAll("[data-animate]")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative px-6 py-28 lg:py-36"
    >
      {/* Side glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-[500px] w-[300px] bg-crimson-glow/5 blur-[100px]" />

      <div className="mx-auto max-w-5xl">
        {/* Section label */}
        <div data-animate className="mb-4 flex items-center gap-3 opacity-0">
          <div className="h-px w-10 bg-crimson" />
          <span className="font-heading text-sm font-medium uppercase tracking-widest text-crimson-light">
            Projects
          </span>
        </div>

        <h2
          data-animate
          className="font-heading mb-14 text-3xl font-bold text-foreground opacity-0 animation-delay-200 sm:text-4xl"
        >
          Featured work.
        </h2>

        <div className="grid gap-8 lg:grid-cols-1">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
