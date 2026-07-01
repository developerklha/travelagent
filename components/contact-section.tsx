// "use client"

// import type React from "react"
// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"

// export function ContactSection() {
//   const [submitted, setSubmitted] = useState(false)

//   function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     setSubmitted(true)
//   }

//   return (
//     <section id="contact" className="bg-background py-20 md:py-28">
//       <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
//         <div>
//           <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-gold">Contact</p>
//           <h2 className="font-serif text-4xl font-semibold leading-tight text-foreground text-balance md:text-5xl">
//             Begin planning your Bhutan escape
//           </h2>
//           <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">
//             Tell us a little about the journey you imagine, and our team will craft a
//             personalized proposal just for you. We typically respond within one business day.
//           </p>
//           <div className="mt-8 overflow-hidden rounded-3xl shadow-sm">
//             <img
//               src="/contact-monastery.png"
//               alt="Serene Bhutanese monastery on a misty cliff with prayer flags"
//               className="h-56 w-full object-cover"
//             />
//           </div>
//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8"
//         >
//           <div className="grid gap-5">
//             <div className="grid gap-2">
//               <Label htmlFor="name">Name</Label>
//               <Input id="name" name="name" placeholder="Your full name" required />
//             </div>
//             <div className="grid gap-2">
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="you@example.com"
//                 required
//               />
//             </div>
//             <div className="grid gap-2">
//               <Label htmlFor="message">Message</Label>
//               <Textarea
//                 id="message"
//                 name="message"
//                 rows={5}
//                 placeholder="Tell us about your dream trip to Bhutan..."
//                 required
//               />
//             </div>
//             <Button
//               type="submit"
//               size="lg"
//               className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
//             >
//               Send Message
//             </Button>
//             {submitted && (
//               <p className="text-center text-sm font-medium text-primary" role="status">
//                 Thank you! We&apos;ll be in touch shortly.
//               </p>
//             )}
//           </div>
//         </form>
//       </div>
//     </section>
//   )
// }




"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setLoading(true)
    setSubmitted(false)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (data.success) {
        setSubmitted(true)

        setForm({
          name: "",
          email: "",
          message: "",
        })
      } else {
        alert("Failed to send message.")
      }
    } catch (error) {
      console.error(error)
      alert("Something went wrong.")
    }

    setLoading(false)
  }

  return (
    <section id= "contact" className="py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-start">

        {/* LEFT SIDE TEXT */}
        <div>
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            Contact
          </p>

          <h2 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Begin planning your Bhutan escape
          </h2>

          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Tell us a little about the journey you imagine, and our team will
            craft a personalized proposal just for you. We typically respond
            within one business day.
          </p>

          <img
            src="/contact-monastery.png"
            alt="Serene Bhutanese monastery on a misty cliff with prayer flags"
            className="mt-8 h-56 w-full rounded-xl object-cover"
          />
        </div>

        {/* RIGHT SIDE FORM */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-border/60 bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-5">

            {/* NAME */}
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* MESSAGE */}
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell us about your dream trip to Bhutan..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* BUTTON */}
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>

            {/* SUCCESS MESSAGE */}
            {submitted && (
              <p
                className="text-center text-sm font-medium text-primary"
                role="status"
              >
                Thank you! We'll be in touch shortly.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}