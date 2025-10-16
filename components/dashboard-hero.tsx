export function DashboardHero() {
  return (
    <section className="relative bg-gradient-to-br from-purple-100 via-blue-50 to-pink-50 py-20 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 opacity-40">
        <svg viewBox="0 0 100 100" className="text-orange-400">
          <circle cx="25" cy="25" r="8" fill="currentColor" />
          <circle cx="75" cy="25" r="8" fill="currentColor" />
          <circle cx="25" cy="75" r="8" fill="currentColor" />
          <circle cx="75" cy="75" r="8" fill="currentColor" />
        </svg>
      </div>

      <div className="absolute top-20 left-1/4">
        <svg width="120" height="20" viewBox="0 0 120 20" className="text-blue-400 opacity-60">
          <path
            d="M0 10 Q 10 0, 20 10 T 40 10 T 60 10 T 80 10 T 100 10 T 120 10"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div>

      <div className="absolute top-10 right-20 w-16 h-16 opacity-50">
        <svg viewBox="0 0 100 100" className="text-orange-500">
          <path d="M 50 10 L 90 90 L 10 90 Z" fill="none" stroke="currentColor" strokeWidth="4" />
        </svg>
      </div>

      <div className="absolute bottom-20 right-10 w-24 h-24 opacity-40">
        <svg viewBox="0 0 100 100" className="text-pink-400">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="4" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="4" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-primary mb-6 font-heading tracking-tight">
            EDUCACIÓN
          </h1>
          <div className="flex justify-center">
            <svg width="150" height="30" viewBox="0 0 150 30" className="text-blue-400">
              <path
                d="M0 15 Q 15 5, 30 15 T 60 15 T 90 15 T 120 15 T 150 15"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
