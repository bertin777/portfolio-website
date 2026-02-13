export function Footer() {
  return (
    <footer className="relative border-t border-border/50 px-6 py-10">
      {/* Subtle top shadow */}
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-crimson/30 to-transparent" />

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <p className="text-sm text-muted-foreground/60">
          From raw data to real-world intelligence.
        </p>
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-crimson/40 to-transparent" />
        <p className="text-xs text-muted-foreground/40">
          &copy; {new Date().getFullYear()} Arul Bertin. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
