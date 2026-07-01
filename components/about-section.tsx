export function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1400&auto=format&fit=crop"
            alt="Prayer flags fluttering over a Bhutanese mountain valley"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gold">About Us</p>
          <h2 className="font-serif text-4xl font-semibold leading-tight text-foreground text-balance md:text-5xl">
            Crafted journeys through the last Himalayan kingdom
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">
            A Boat of Snow is a Bhutan-based luxury travel company devoted to revealing the
            soul of the kingdom — its cliff-perched monasteries, its glacial rivers, and the
            warmth of its people. Founded by local guides who grew up among these mountains,
            we design intimate, unhurried itineraries that balance comfort with authentic
            discovery.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            From your first prayer at dawn to the final toast beneath a sky of stars, every
            detail is handled with care, so you can simply be present in one of the most
            beautiful places on earth.
          </p>
        </div>
      </div>
    </section>
  )
}
