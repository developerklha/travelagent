import { Mountain, Mail, Phone, AtSign, Send, Share2 } from "lucide-react"

const quickLinks = [
  { label: "About", href: "/#about" },
  { label: "Featured Tours", href: "/#tours" },
  { label: "Why Choose Us", href: "/#why-us" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Contact", href: "/#contact" },
]

const socials = [
  {
    label: "Instagram",
    icon: AtSign,
    href: "https://www.instagram.com/aboat_of_snow/",
  },
  {
    label: "WhatsApp",
    icon: Phone,
    href: "https://wa.me/97577379913",
  },
  {
    label: "Facebook",
    icon: Share2,
    href: "https://facebook.com/YOUR_PAGE_NAME",
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <Mountain className="size-6 text-gold" aria-hidden="true" />
            <span className="font-serif text-xl font-semibold">A Boat of Snow</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/75 text-pretty">
            Luxury travel experiences across Bhutan, crafted by local guides who call these
            mountains home.
          </p>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-primary-foreground/75 transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-gold" aria-hidden="true" />
              <a href="mailto:tashitobden00@gmail.com" className="transition-colors hover:text-gold">
                tashitobden00@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-gold" aria-hidden="true" />
              <a href="tel:+9751234567" className="transition-colors hover:text-gold">
                +975 77 379913
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-lg font-semibold">Follow Us</h3>
          <div className="mt-4 flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-gold hover:text-gold-foreground"
              >
                <social.icon className="size-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-primary-foreground/60">
          &copy; {new Date().getFullYear()} A Boat of Snow. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
