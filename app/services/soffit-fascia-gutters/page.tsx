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
import { ArrowRight, Phone, Wind, Hammer, Droplets, Users } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/site-data";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Soffit, Fascia & Gutters in Illinois & Wisconsin | ZPR Roofing",
  description:
    "Soffit and fascia replacement, new gutters, and gutter guards from ZPR Roofing in Northern Illinois and southern Wisconsin. Free estimates.",
  alternates: { canonical: "/services/soffit-fascia-gutters" },
  openGraph: {
    title: "Soffit, Fascia & Gutters in Illinois & Wisconsin | ZPR Roofing",
    description:
      "Soffit and fascia replacement, new gutters, and gutter guards from ZPR Roofing in Northern Illinois and southern Wisconsin.",
    url: "/services/soffit-fascia-gutters",
  },
  twitter: {
    card: "summary_large_image",
    title: "Soffit, Fascia & Gutters in Illinois & Wisconsin | ZPR Roofing",
    description:
      "Soffit and fascia replacement, new gutters, and gutter guards from ZPR Roofing in Northern Illinois and southern Wisconsin.",
  },
};

const FAQS = [
  {
    q: "Can you install new gutters when you replace my roof?",
    a: "Yes. If your gutters are old or damaged, replacing them along with the roof means everything at the roof edge is new at the same time. We can include both in one estimate.",
  },
  {
    q: "Do you install gutter guards?",
    a: "Yes. Gutter guards keep leaves and debris out of your gutters so water can drain. We can add them to new gutters.",
  },
  {
    q: "Why do gutters matter for my roof?",
    a: "Gutters that overflow or pull away let water run behind them and soak the fascia and roof edge. Over time that can rot wood and lead to leaks. In winter, clogged gutters can also add to ice buildup at the eaves.",
  },
  {
    q: "What is the difference between soffit and fascia?",
    a: "Fascia is the board that runs along the edge of your roof, where your gutters attach. Soffit is the panel underneath the roof overhang. We replace them together as one service.",
  },
  {
    q: "My soffit already has vents. Why would it need openings cut behind it?",
    a: "Vents in the soffit panel only let air through if there is an opening in the plywood behind them. Without that opening, the soffit looks vented, but no air reaches the attic. Not many people know to check for this. If we find it, we cut the openings so your attic gets the airflow it needs.",
  },
  {
    q: "Can hail damage gutters?",
    a: "Yes. Hail can dent gutters and downspouts and knock gutter guards loose. If a storm hit your area, we can check your roof and gutters together. Learn more on our Storm Damage page.",
  },
];

const INCLUDES = [
  {
    icon: Droplets,
    title: "New gutters and gutter guards",
    description: "Old, sagging, or leaking gutters replaced, with guards to keep leaves and debris out.",
  },
  {
    icon: Hammer,
    title: "Soffit and fascia replacement",
    description: "Rotted or damaged soffit and fascia removed and replaced together.",
  },
  {
    icon: Wind,
    title: "Intake ventilation",
    description: "Openings cut behind vented soffit so air can reach your attic.",
  },
  {
    icon: Users,
    title: "In-house crew",
    description: "The same crew that does our roofing does this work. No subcontractors.",
  },
];

export default function SoffitFasciaGuttersPage() {
  return (
    <main className="min-h-screen">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Soffit, Fascia & Gutters", href: "/services/soffit-fascia-gutters" },
          ]),
          serviceSchema(
            "Soffit, fascia, and gutter installation",
            "Soffit, fascia, and gutter installation in Northern Illinois and Southern Wisconsin",
          ),
          faqSchema(FAQS),
        ]}
      />
      <Header />

      <section className="pt-32 pb-10 px-6">
        <div className="container mx-auto max-w-5xl">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Soffit, Fascia & Gutters", href: "/services/soffit-fascia-gutters" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="text-primary text-sm font-medium tracking-wider uppercase mb-3">
              Where your roof meets the rest of the house.
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-semibold text-balance mb-6">
              Soffit, Fascia &amp; Gutters
            </h1>
            <p className="text-lg text-muted-foreground text-balance mb-5">
              A roof sheds water. Your gutters decide where it goes next. When gutters sag, leak, or overflow, water runs
              down the fascia, soaks the ground along your foundation, and in winter it can freeze at the roof edge.
            </p>
            <p className="text-lg text-muted-foreground text-balance mb-8">
              ZPR Roofing replaces soffit and fascia and installs new gutters and gutter guards in Rockford, Machesney
              Park, Rockton, Janesville, and across Northern Illinois and southern Wisconsin. Because we are a roofing
              company, we look at how the roof edge, soffit, fascia, and gutters work together, not just one piece on its
              own.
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
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold mb-6 text-balance">
            Soffit, Fascia &amp; Ventilation
          </h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Fascia is the board along the edge of your roof that your gutters attach to. Soffit covers the underside of
              the roof overhang. When either one rots or pulls loose, water and pests can get in, and new gutters have
              nothing solid to hang on. We replace soffit and fascia together as one service.
            </p>
            <p>
              We find a lot of homes without proper attic ventilation. On some, the soffit looks vented, but there are no
              openings cut into the plywood behind it, so no air can reach the attic. When we find this, we cut intake
              openings so air can flow in. There are different ways to ventilate an attic, at different price points, and
              we will walk you through the options that fit your home.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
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
                <div key={item.title} className="p-6 rounded-2xl bg-secondary/50 border border-border">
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

      <section className="py-16 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-balance">
              Recent soffit, fascia, and gutter work
            </h2>
          </div>

          <div className="mb-14">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-background border border-border">
                <Image
                  src="/projects/sfg-gutters-before-featured.jpg"
                  alt="Corner of a two-story house with beige siding and old white gutters and downspout"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 text-xs font-medium text-foreground backdrop-blur">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-background border border-border">
                <Image
                  src="/projects/sfg-gutters-after-featured.jpg"
                  alt="Corner of a two-story house with new dark brown gutters, downspout, soffit and fascia"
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
              New gutters, downspouts, soffit and fascia.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {[
                { src: "/projects/sfg-gutters-before-thumb-1.jpg", alt: "Detached garage with beige siding and old white gutters, soffit and fascia" },
                { src: "/projects/sfg-gutters-before-thumb-2.jpg", alt: "Aerial view of a shingle roof and old white gutters above a back patio" },
                { src: "/projects/sfg-gutters-after-thumb-1.jpg", alt: "New dark brown gutter, downspout and soffit next to a white garage door, with a ZPR Roofing truck sign" },
                { src: "/projects/sfg-gutters-after-thumb-2.jpg", alt: "Garage with beige siding and new dark brown gutters, downspout, soffit and fascia" },
              ].map((t) => (
                <div key={t.src} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-background border border-border">
                  <Image src={t.src} alt={t.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-background border border-border">
                <Image
                  src="/projects/sfg-vented-1.jpg"
                  alt="Close-up of new dark vented soffit panels and a downspout under the roof edge"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-background border border-border">
                <Image
                  src="/projects/sfg-vented-2.jpg"
                  alt="Long run of new dark vented soffit and fascia under a porch roof, with a downspout at the corner"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground text-center mt-4 italic">
              New vented soffit so air can flow into the attic.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { href: "/services/new-installation", label: "Roof Replacement" },
              { href: "/services/roof-repair", label: "Roof Repair" },
              { href: "/services/storm-damage", label: "Storm Damage" },
              { href: "/services/siding", label: "Siding" },
              { href: "/areas-we-serve", label: "All Service Areas" },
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

      <section className="py-20 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold mb-10 text-center text-balance">
            FAQs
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
            Gutters, soffit, or fascia need replacing?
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
