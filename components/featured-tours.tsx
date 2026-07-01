import Link from "next/link"
import { Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { tours } from "@/lib/tours"

export function FeaturedTours() {
  return (
    <section id="tours" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Featured Tours
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight text-foreground text-balance md:text-5xl">
            Signature Bhutan experiences
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
            Hand-crafted itineraries for every kind of traveler, each led by expert local guides.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {tours.map((tour) => (
            <Card
              key={tour.slug}
              className="overflow-hidden rounded-3xl border-border/60 pt-0 shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={tour.image || "/placeholder.svg"}
                  alt={tour.imageAlt}
                  className="size-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute right-4 top-4 rounded-full bg-gold px-3 py-1 text-sm font-semibold text-gold-foreground">
                  {tour.price}
                </span>
              </div>
              <CardContent className="px-6">
                <div className="flex items-center gap-1.5 text-sm font-medium text-river">
                  <Clock className="size-4" aria-hidden="true" />
                  {tour.duration}
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-foreground">
                  {tour.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground text-pretty">
                  {tour.description}
                </p>
              </CardContent>
              <CardFooter className="px-6">
                <Link href={`/tours/${tour.slug}`}>
  <Button
    variant="outline"
    className="w-full rounded-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
  >
    View Details
  </Button>
</Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
