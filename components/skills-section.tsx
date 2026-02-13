"use client"

import { useEffect, useRef } from "react"
import {
  Brain,
  Database,
  BarChart3,
  Code2,
  GitBranch,
  Layers,
  FlaskConical,
  Globe,
  Server,
  Wrench,
  Sigma,
  Binary,
} from "lucide-react"

const coreSkills = [
  { name: "Machine Learning", icon: Brain },
  { name: "Data Preprocessing", icon: Database },
  { name: "Feature Engineering", icon: Wrench },
  { name: "Model Evaluation", icon: BarChart3 },
  { name: "Statistical Analysis", icon: Sigma },
  { name: "Python", icon: Binary },
]

const engineeringSkills = [
  { name: "Flask", icon: FlaskConical },
  { name: "React (Basic)", icon: Code2 },
  { name: "Node.js (Basic)", icon: Server },
  { name: "MongoDB / SQL", icon: Layers },
  { name: "Git & Version Control", icon: GitBranch },
  { name: "Web Development", icon: Globe },
]

function SkillCard({
  name,
  icon: Icon,
}: {
  name: string
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <div className="glass group flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:border-crimson/30 hover:shadow-lg hover:shadow-crimson-glow/10">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-crimson/10 text-crimson-light transition-colors duration-300 group-hover:bg-crimson/20">
        <Icon className="h-5 w-5" />
      </div>
      <span className="text-sm font-medium text-foreground">{name}</span>
    </div>
  )
}

export function SkillsSection() {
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
      id="skills"
      ref={sectionRef}
      className="relative px-6 py-28 lg:py-36"
    >
      {/* Side glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[300px] -translate-y-1/2 bg-crimson-glow/5 blur-[100px]" />

      <div className="mx-auto max-w-5xl">
        {/* Section label */}
        <div data-animate className="mb-4 flex items-center gap-3 opacity-0">
          <div className="h-px w-10 bg-crimson" />
          <span className="font-heading text-sm font-medium uppercase tracking-widest text-crimson-light">
            Skills
          </span>
        </div>

        <h2
          data-animate
          className="font-heading mb-14 text-3xl font-bold text-foreground opacity-0 animation-delay-200 sm:text-4xl"
        >
          Technical proficiency.
        </h2>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Core Expertise */}
          <div data-animate className="opacity-0 animation-delay-400">
            <h3 className="font-heading mb-6 text-lg font-semibold text-foreground">
              Core Expertise
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {coreSkills.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </div>

          {/* Engineering Capability */}
          <div data-animate className="opacity-0 animation-delay-600">
            <h3 className="font-heading mb-6 text-lg font-semibold text-foreground">
              Engineering Capability
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {engineeringSkills.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
