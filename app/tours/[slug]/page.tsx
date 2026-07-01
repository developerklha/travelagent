import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Check, Clock, Users, Mountain, CalendarDays } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { tours, getTour } from "@/lib/tours"

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tour = getTour(slug)
  if (!tour) return { title: "Tour Not Found | A Boat of Snow" }
  return {
    title: `${tour.title} | A Boat of Snow`,
    description: tour.description,
  }
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tour = getTour(slug)
  if (!tour) notFound()

  const facts = [
    { icon: Clock, label: "Duration", value: tour.duration },
    { icon: Users, label: "Group Size", value: tour.groupSize },
    { icon: Mountain, label: "Difficulty", value: tour.difficulty },
    { icon: CalendarDays, label: "Best Season", value: tour.bestSeason },
  ]

  return (
    <main className="bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden">
        <img
          src={tour.image || "/placeholder.svg"}
          alt={tour.imageAlt}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-foreground/30" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-12">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            {tour.duration} • from {tour.price}
          </p>
          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight text-background text-balance md:text-6xl">
            {tour.title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <Link
          href="/#tours"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to all tours
        </Link>

        {/* Quick facts */}
        <div className="mt-8 grid gap-4 rounded-3xl border border-border/60 bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex items-center gap-3">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-river">
                <fact.icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                  {fact.label}
                </span>
                <span className="block font-medium text-foreground">{fact.value}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl font-semibold text-foreground">Overview</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">
              {tour.longDescription}
            </p>

            {/* Highlights */}
            <h2 className="mt-12 font-serif text-3xl font-semibold text-foreground">Highlights</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {tour.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-foreground">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            {/* Itinerary */}
            <h2 className="mt-12 font-serif text-3xl font-semibold text-foreground">Itinerary</h2>
            <ol className="mt-6 space-y-6 border-l border-border pl-6">
              {tour.itinerary.map((step) => (
                <li key={step.day} className="relative">
                  <span className="absolute -left-[1.65rem] top-1 size-3 rounded-full bg-gold ring-4 ring-background" />
                  <p className="text-sm font-medium uppercase tracking-wide text-river">
                    {step.day}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground text-pretty">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Booking aside */}
          <aside className="lg:col-span-1">
            <div className="sticky top-8 rounded-3xl border border-border/60 bg-card p-7 shadow-sm">
              <p className="text-sm text-muted-foreground">Starting from</p>
              <p className="mt-1 font-serif text-4xl font-semibold text-foreground">
                {tour.price}
                <span className="ml-1 text-base font-normal text-muted-foreground">/ person</span>
              </p>

              <h3 className="mt-6 font-medium text-foreground">What&apos;s included</h3>
              <ul className="mt-3 space-y-2.5">
                {tour.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-river" aria-hidden="true" />
                    <span className="leading-relaxed text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                render={<Link href="/#contact" />}
                className="mt-7 w-full rounded-full bg-gold text-gold-foreground hover:bg-gold/90"
              >
                Plan This Trip
              </Button>
              <Button
                render={<Link href="/#tours" />}
                variant="outline"
                className="mt-3 w-full rounded-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Browse Other Tours
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
