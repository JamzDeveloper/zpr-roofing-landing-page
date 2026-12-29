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
import { ArrowRight, Phone, Home, Award, Users, CalendarCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { BUSINESS } from "@/lib/site-data";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Roof Replacement in Illinois & Wisconsin | ZPR Roofing",
  description:
    "Full roof replacements by a family-owned, in-house crew. Asphalt shingle, metal, and specialty systems installed across Northern Illinois and Southern Wisconsin. Free estimates.",
  alternates: { canonical: "/services/new-installation" },
  openGraph: {
    title: "Roof Replacement in Illinois & Wisconsin | ZPR Roofing",
    description:
      "Full roof replacements by a family-owned, in-house crew. Asphalt shingle, metal, and specialty systems installed across Northern Illinois and Southern Wisconsin.",
    url: "/services/new-installation",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roof Replacement in Illinois & Wisconsin | ZPR Roofing",
    description:
      "Full roof replacements by a family-owned, in-house crew across Northern Illinois and Southern Wisconsin.",
  },
};

const FAQS = [
  {
    q: "How do I know whether I need a repair or a full replacement?",
    a: "It comes down to the roof's age, how far the damage has spread, and the condition of the decking underneath. A few damaged shingles can usually be repaired. Widespread wear, repeated leaks, or storm damage across the whole roof usually means replacement. We will inspect, tell you honestly which one makes sense, and explain why.",
  },
  {
    q: "What roofing materials do you install?",
    a: "Architectural asphalt shingles, standing seam and exposed fastener metal, tile roofs, and specialty shingles like F-Wave. For flat and low-slope sections, we work with TPO and EPDM single-ply systems. We help you pick the material that fits the home, the look you want, and the budget.",
  },
  {
    q: "How long does a roof replacement take?",
    a: "Most residential roof replacements take one to three days, depending on size, pitch, complexity, and weather. We walk you through a specific timeline during your estimate and give you a start date, not a window.",
  },
  {
    q: "Do you handle the tear-off and cleanup?",
    a: "Yes. A full replacement means tearing off the old roof down to the decking, inspecting what we find, replacing any damaged wood, installing underlayment and flashing, and then the new roof system. We use tarps to protect landscaping, run magnetic sweeps for nails, and leave the yard cleaner than we found it.",
  },
];

const INCLUDES = [
  { icon: Home, title: "Full tear-off", description: "Old roof removed down to the decking, so hidden damage is found and fixed before the new roof goes on." },
  { icon: Award, title: "Quality materials", description: "Architectural asphalt, standing seam and exposed fastener metal, or specialty shingles, chosen to fit the home and budget." },
  { icon: Users, title: "In-house crew", description: "The same crew that inspects your roof installs it. No subcontractors." },
  { icon: CalendarCheck, title: "Written scope", description: "You get a clear scope of work with photos, timing, and pricing before anything starts." },
];

export default function RoofReplacementPage() {
  return (
    <main className="min-h-screen">
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Roof Replacement", href: "/services/new-installation" },
          ]),
          serviceSchema("Roof Replacement", "Roof replacement in Northern Illinois and Southern Wisconsin"),
          faqSchema(FAQS),
        ]}
      />
      <Header />

      <section className="pt-32 pb-10 px-6">
        <div className="container mx-auto max-w-5xl">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Roof Replacement", href: "/services/new-installation" },
            ]}
          />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium mb-6">
              <Home className="w-3.5 h-3.5" />
              Full roof replacement
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-semibold text-balance mb-6">
              Roof Replacement
            </h1>
            <p className="text-lg text-muted-foreground text-balance mb-8">
              A full replacement means tearing the old roof off down to the decking, fixing anything we find under
              there, and installing a system that is right for the home. Our in-house crew does the work from start to
              finish.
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

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              At ZPR Roofing, we bring over 15 years of hands-on roofing and exterior construction experience directly
              to homeowners and property owners. Our background comes from working in the field, not behind a desk,
              which allows us to provide real-world knowledge, honest recommendations, and quality workmanship on every
              project. We proudly use our own in-house roofing crew for all installations and repairs, helping ensure
              consistent quality control and accountability.
            </p>
            <p>
              Our company was founded on the belief that homeowners should have direct access to knowledgeable
              professionals who understand proper roofing systems, repair methods, ventilation requirements, and quality
              installation practices. From inspection to project completion, our goal is to deliver reliable service,
              clear communication, and workmanship we stand behind.
            </p>
          </div>

          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold mt-10 mb-6 text-balance">
            Roofing materials we install
          </h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              We install architectural asphalt shingles, and we also specialize in standing seam and exposed fastener
              metal roofing for homes, farmhouses, and acreage properties. If you want a distinctive shingle profile, we
              offer F-Wave synthetic shingles. We&apos;ll walk you through the options based on your roof design, the
              look you want, and your budget.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-balance">
              Recent replacements
            </h2>
          </div>

          <div className="mb-14">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-background border border-border">
                <Image
                  src="/projects/replace-p1-before.jpg"
                  alt="Faded red shingle roof with three skylights, before replacement"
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
                  src="/projects/replace-p1-after.jpg"
                  alt="New gray architectural shingle roof with three skylights"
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
              Shingle roof replacement.
            </p>
          </div>

          <div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-background border border-border">
                <Image
                  src="/projects/replace-p2-before.jpg"
                  alt="Worn gray and red shingle roof seen from the ridge, before replacement"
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
                  src="/projects/replace-p2-after.jpg"
                  alt="New architectural shingle roof with new vents, seen from the ridge"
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
              Shingle roof &amp; damaged decking replacement.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {[
                { src: "/projects/replace-p2-tearoff.jpg", alt: "Roof stripped to the decking during tear-off, with old and new decking panels" },
                { src: "/projects/replace-p2-decking-1.jpg", alt: "Roof decking with sections removed, showing gaps where damaged boards came out" },
                { src: "/projects/replace-p2-decking-2.jpg", alt: "Open roof showing a bathroom exhaust duct that ends inside the attic insulation" },
                { src: "/projects/replace-p2-decking-replaced.jpg", alt: "New roof decking installed, with a crew member nailing panels" },
              ].map((t) => (
                <div key={t.src} className="relative aspect-[4/3] rounded-xl overflow-hidden bg-background border border-border">
                  <Image src={t.src} alt={t.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-secondary border border-border">
              <Image
                src="/projects/fwave-chimney.jpg"
                alt="Finished specialty shingle roof around a stone chimney"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-primary text-sm font-medium tracking-wider uppercase mb-2">Specialty Shingles</p>
              <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-semibold mb-4">
                F-Wave: the look of slate or cedar, without the weight or maintenance
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                F-Wave specialty shingles are a modern alternative to natural slate and cedar, with the appearance of
                either but much better impact and weather resistance. We install them on homes where the owner wants a
                distinctive roof that is still built for Midwest storms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-balance">
              What's included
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

      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold mb-10 text-center text-balance">
            Roof replacement FAQs
          </h2>
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border rounded-xl px-6 bg-secondary/30"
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
            Thinking about a new roof?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Get a free, no-pressure estimate. We will inspect first and give you a straight answer.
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
