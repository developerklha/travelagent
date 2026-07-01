import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background image */}
      <img
        src="https://api.escapehimalaya.com/media/blog/banner/bhutan-kingdom-thunder-dragon-1709041193.jpg"
        alt="The Himalayan landscape and monastery cliffs of Bhutan"
        className="absolute inset-0 size-full object-cover"
      />
      {/* Overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/80" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-background">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-gold">
          Bhutan &middot; Land of the Thunder Dragon
        </p>
        <h1 className="font-serif text-5xl font-semibold leading-tight text-balance sm:text-6xl md:text-7xl">
          A Boat of Snow
        </h1>
        <p className="mx-auto mt-5 max-w-xl font-serif text-2xl text-background/90 text-balance">
          Luxury Travel Experiences Across Bhutan
        </p>
        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-background/80 text-pretty">
          Journey through sacred monasteries, prayer-flag ridgelines, and serene Himalayan
          valleys on thoughtfully crafted private adventures designed around you.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
  <a href="#tours">
    <Button
      size="lg"
      className="w-full rounded-full bg-gold px-8 text-gold-foreground hover:bg-gold/90 sm:w-auto"
    >
      Explore Tours
    </Button>
  </a>

  <a href="#contact">
    <Button
      size="lg"
      variant="outline"
      className="w-full rounded-full border-background/60 bg-transparent px-8 text-background hover:bg-background hover:text-primary sm:w-auto"
    >
      Contact Us
    </Button>
  </a>
</div>
        </div>
      </div>
    </section>
  )
}
