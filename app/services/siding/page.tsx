import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TrustBar } from "@/components/trust-bar";
import { JsonLd } from "@/components/json-ld";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, Phone, Home, Users, FileText, DollarSign } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/site-data";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Siding Replacement in Illinois & Wisconsin | ZPR Roofing",
  description:
    "Siding installation and replacement from ZPR Roofing in Northern Illinois and southern Wisconsin. Same in-house crew as our roofing work. Free estimates.",
  alternates: { canonical: "/services/siding" },
  openGraph: {
    title: "Siding Replacement in Illinois & Wisconsin | ZPR Roofing",
    description:
      "Siding installation and replacement from ZPR Roofing in Northern Illinois and southern Wisconsin. Same in-house crew as our roofing work.",
    url: "/services/siding",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siding Replacement in Illinois & Wisconsin | ZPR Roofing",
    description:
      "Siding installation and replacement from ZPR Roofing in Northern Illinois and southern Wisconsin.",
  },
};

const FAQS = [
  {
    q: "Do you replace siding and roofs on the same home?",
    a: "Yes. If both need work, we can look at them together and give you one estimate that covers the roof and the siding.",
  },
  {
    q: "How do I know if my siding needs to be replaced?",
    a: "Common signs are cracked, warped, or loose panels, siding that has faded or chalked, and water stains or peeling paint on the inside walls. If you are not sure, we can take a look and tell you whether a repair or replacement makes more sense.",
  },
  {
    q: "Can hail damage siding?",
    a: "Yes. Hail can crack, dent, or chip siding, and the damage is often on the side of the house that faced the storm. If a storm hit your area, we can inspect your roof and siding together. Learn more on our Storm Damage page.",
  },
];

const INCLUDES = [
  {
    icon: FileText,
    title: "Free estimate",
    description: "We look at your siding in person and give you a written estimate at no cost.",
  },
  {
    icon: Users,
    title: "In-house crew",
    description: "The same crew that does our roofing installs your siding. No subcontractors.",
  },
  {
    icon: Home,
    title: "Written scope",
    description: "You see exactly what is being replaced before any work starts.",
  },
  {
    icon: DollarSign,
    title: "Financing available",
    description: "Spread out the cost with our financing options.",
  },
];

export default function SidingPage() {
  return (
    <main className="min-h-screen">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Siding", href: "/services/siding" },
          ]),
          serviceSchema("Siding installation", "Siding installation and replacement in Northern Illinois and Southern Wisconsin"),
          faqSchema(FAQS),
        ]}
      />
      <Header />

      <section className="pt-32 pb-10 px-6">
        <div className="container mx-auto max-w-5xl">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Siding", href: "/services/siding" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-primary text-sm font-medium tracking-wider uppercase mb-3">
              The rest of your home&apos;s exterior.
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-semibold text-balance mb-6">
              Siding Installation &amp; Replacement
            </h1>
            <p className="text-lg text-muted-foreground text-balance mb-5">
              Roofing is our main focus, but your roof is only part of what keeps weather out of your home. ZPR Roofing
              also installs and replaces siding in Rockford, Machesney Park, Rockton, Janesville, and across Northern
              Illinois and southern Wisconsin, with the same in-house crew that handles our roofing work.
            </p>
            <p className="text-lg text-muted-foreground text-balance mb-8">
              If your siding is cracked, loose, faded, or letting water in, we will look at it, tell you what we see, and
              give you a written estimate. If your roof needs work too, we can scope both at the same time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact">
                <Button size="lg" className="rounded-full px-7">
                  Get a Free Estimate
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href={BUSINESS.phoneHref}>
                <Button size="lg" variant="outline" className="rounded-full px-7 bg-transparent">
                  <Phone className="w-4 h-4 mr-2" />
                  {BUSINESS.phone}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="py-16 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-balance">
              What&apos;s included
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {INCLUDES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 rounded-2xl bg-background border border-border">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-balance">
              Recent siding projects
            </h2>
          </div>

          <div className="mb-14">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border">
                <Image
                  src="/projects/siding-p1-before-featured.jpg"
                  alt="Pale yellow siding along a back deck with a hot tub, before new siding"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 text-xs font-medium text-foreground backdrop-blur">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border">
                <Image
                  src="/projects/siding-p1-after-featured.jpg"
                  alt="Back deck wall with new dark gray siding and dark window trim"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary/90 text-xs font-medium text-primary-foreground backdrop-blur">
                  After
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center mt-4 italic">
              New siding, soffit, fascia and gutters.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {[
                { src: "/projects/siding-p1-before-thumb-1.jpg", alt: "Back of a house with pale yellow siding, a wood deck and stone steps, before new siding" },
                { src: "/projects/siding-p1-after-thumb-1.jpg", alt: "Two-car garage with new dark gray siding, dark trim and new gutters next to a stone front" },
                { src: "/projects/siding-p1-after-thumb-2.jpg", alt: "Side of a house with new dark gray siding, basement windows and an air conditioner" },
                { src: "/projects/siding-p1-after-thumb-3.jpg", alt: "Garage corner with new dark siding, dark soffit and fascia, and a downspout" },
              ].map((t) => (
                <div key={t.src} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-secondary border border-border">
                  <Image src={t.src} alt={t.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border">
                <Image
                  src="/projects/siding-p2-before-featured.jpg"
                  alt="Garage with beige siding and white trim and gutters, before new siding"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 text-xs font-medium text-foreground backdrop-blur">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border">
                <Image
                  src="/projects/siding-p2-after-featured.jpg"
                  alt="Front of a garage with new brown siding and shake-style siding above the doors"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary/90 text-xs font-medium text-primary-foreground backdrop-blur">
                  After
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center mt-4 italic">
              New Mastic Carved D4 siding with Cedar Discovery shake accents in the gables.
            </p>

            <div className="grid grid-cols-2 gap-3 mt-6 max-w-2xl mx-auto">
              {[
                { src: "/projects/siding-p2-before-thumb.jpg", alt: "Front of a ranch house with beige siding and two ZPR Roofing trucks in the driveway" },
                { src: "/projects/siding-p2-after-thumb.jpg", alt: "Garage with new brown siding, shake-style siding in the gable and dark trim" },
              ].map((t) => (
                <div key={t.src} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-secondary border border-border">
                  <Image src={t.src} alt={t.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold mb-6 text-balance">
            Siding Built for Northern Illinois and Southern Wisconsin Weather
          </h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Winters here are hard on siding. Freeze-thaw cycles open up small cracks, strong winds pull at loose
              panels, and summer storms can bring hail. Once water gets behind your siding, it can soak the wall
              underneath and cause rot you can&rsquo;t see from the outside. Catching damage early often means a smaller
              repair instead of a full replacement.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-3">
            {[
              { href: "/services/new-installation", label: "Roof Replacement" },
              { href: "/services/storm-damage", label: "Storm Damage" },
              { href: "/services/soffit-fascia-gutters", label: "Soffit, Fascia & Gutters" },
              { href: "/areas-we-serve/rockford-roofing", label: "Rockford Service Area" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/50 hover:bg-secondary transition-all"
              >
                <span className="font-medium text-foreground">{item.label}</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold mb-10 text-center text-balance">
            Siding FAQs
          </h2>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border rounded-xl px-6 bg-background"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-medium pr-4">{f.q}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="py-20 px-6 bg-foreground">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-semibold text-background mb-4 text-balance">
            Need new siding?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Get a free estimate or call {BUSINESS.phone}.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="rounded-full px-8 bg-background text-foreground hover:bg-background/90">
                Get a Free Estimate
              </Button>
            </Link>
            <Link href={BUSINESS.phoneHref}>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 border-background/30 text-background hover:bg-background/10 bg-transparent"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call {BUSINESS.phone}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
