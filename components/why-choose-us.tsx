import { Users, Map, BedDouble, Headphones } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Users,
    title: "Local Bhutanese Guides",
    description: "Born-and-raised experts who share the stories behind every valley and temple.",
  },
  {
    icon: Map,
    title: "Personalized Tours",
    description: "Itineraries shaped entirely around your pace, interests, and sense of wonder.",
  },
  {
    icon: BedDouble,
    title: "Comfortable Accommodation",
    description: "Handpicked boutique lodges and luxury stays with authentic Bhutanese charm.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "A dedicated team by your side from arrival to departure, day and night.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Why Choose Us
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight text-foreground text-balance md:text-5xl">
            Travel with quiet confidence
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="rounded-3xl border-border/60 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <CardContent className="flex flex-col items-center px-6">
                <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <feature.icon className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
