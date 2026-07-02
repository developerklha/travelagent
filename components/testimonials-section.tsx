import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    quote:
      "Every detail was flawless. Our guide felt like family, and watching sunrise over Tiger's Nest is a memory I'll treasure forever.",
    name: "Eleanor Whitfield",
    location: "London, UK",
    avatar:
      "https://img.magnific.com/free-psd/contact-icon-illustration-isolated_23-2151903337.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    quote:
      "The Himalayan trek pushed me in the best way, with comfort and care at every camp. A truly luxurious adventure.",
    name: "Aman",
    location: "India",
    avatar:
      "https://img.magnific.com/free-psd/contact-icon-illustration-isolated_23-2151903337.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    quote:
      "From the festival colors to the quiet monasteries, A Boat of Snow showed us a Bhutan we never could have found alone.",
    name: "Sofia Martinez",
    location: "Madrid, Spain",
    avatar:
      "https://img.magnific.com/free-psd/contact-icon-illustration-isolated_23-2151903337.jpg?semt=ais_hybrid&w=740&q=80",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-tight text-foreground text-balance md:text-5xl">
            Stories from our travelers
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="rounded-3xl border-border/60 shadow-sm">
              <CardContent className="flex h-full flex-col px-6">
                <div className="flex gap-0.5 text-gold" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 leading-relaxed text-foreground text-pretty">
                  {`"${t.quote}"`}
                </blockquote>
                <div className="mt-6 flex items-center gap-3">
                  <img
                    src={t.avatar || "/placeholder.svg"}
                    alt={`Portrait of ${t.name}`}
                    className="size-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
