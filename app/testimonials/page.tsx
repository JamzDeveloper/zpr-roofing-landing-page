import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { GoogleReviewCard, type GoogleReviewData } from "@/components/google-review-card";
import { Phone, ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials | ZPR Roofing",
  description:
    "Read reviews from satisfied ZPR Roofing customers throughout Northern Illinois and Southern Wisconsin.",
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: "Customer Testimonials | ZPR Roofing",
    description:
      "Read reviews from satisfied ZPR Roofing customers throughout Northern Illinois and Southern Wisconsin.",
    url: "/testimonials",
  },
  twitter: {
    card: "summary_large_image",
    title: "Customer Testimonials | ZPR Roofing",
    description:
      "Read reviews from satisfied ZPR Roofing customers throughout Northern Illinois and Southern Wisconsin.",
  },
};

const REVIEWS: GoogleReviewData[] = [
  {
    author: "Jennifer Yaggi",
    paragraphs: [
      "I loved everything about our experience with ZPR Roofing. They were professional and timely in making the repair while communicating clearly throughout the process. I would highly recommend them to anyone.",
    ],
  },
  {
    author: "Kervin Ral",
    paragraphs: [
      "Very good company!!. Very prompt on the job and great work done on my roof!! I would recommend them to do your roofing!!",
    ],
  },
  {
    author: "Joseph Gryz",
    paragraphs: [
      "Humberto conducted a full free inspection of my leaking roof within two business days of my call. He identified two separate areas that needed repair. He showed me photos immediately and sent a written report with photos of the leaks and recommended repair. He is not salesperson but the owner who will do the actual work with his crew. Exceeded my expectations.",
    ],
  },
  {
    author: "Blanca Vigil",
    paragraphs: [
      "I truly cannot say enough good things about this roofing company! From start to finish, the entire experience was smooth, professional, and honestly stress free. The team was incredibly nice, respectful, and courteous the whole time they were here. They took the time to explain everything clearly and made sure I felt comfortable with the process before they even started. Which really put my mind at ease and reassured me that I picked the right team.",
      "What really stood out to me was how professional and organized they were. You could tell right away that they take pride in their work. The crew worked together seamlessly. It was obvious they had a strong bond and genuinely enjoyed working alongside one another. I could hear the chatter and laughter, not just robot like at work ! (Personally I love that) That kind of teamwork showed in the quality of their craftsmanship.",
      "The roof itself looks absolutely spectacular. The attention to detail is noticeable, and the finished product completely transformed the look of my home. It's not just functional, it looks beautiful.",
      "Another thing I truly appreciated was how careful they were throughout the entire project. They were very mindful of my property and made sure nothing was damaged during the process. It gave me peace of mind watching how intentional they were with their materials, tools, and cleanup.",
      "And speaking of cleanup ! They left everything spotless. I didn't have to lift a single finger. When they were done, it looked like they had never even been there (except now I have an amazing new roof!). That level of care and respect is rare and deeply appreciated.",
      "If you're looking for a roofing company that is professional, hardworking, respectful, and delivers exceptional results, I would absolutely recommend them. They exceeded my expectations in every way.",
      "Thank you !!",
    ],
  },
  {
    author: "Magdalena Lainez",
    paragraphs: ["ZPR ROOFING. They do an excellent work. And a great price."],
  },
  {
    author: "Karina Castelan",
    paragraphs: ["Great service and excellent work! Beto did our roof and for a reasonable price."],
  },
  {
    author: "Javier Castelan",
    paragraphs: [
      "Excellent service Beto and his crew did my roof they did and amazing job really happy with their service definitely will recommend",
    ],
  },
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-primary text-primary" />
            ))}
          </div>
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Customer Reviews
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl font-semibold text-balance mb-6">
            Customer Reviews & Testimonials
          </h1>
          <p className="text-lg text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Read what our satisfied customers throughout Northern Illinois and
            Southern Wisconsin have to say about their experience with ZPR Roofing. Quality work and exceptional service
            are what set us apart.
          </p>
        </div>
      </section>

      <section className="pb-24 px-6 bg-secondary/30 pt-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((r, i) => (
              <GoogleReviewCard key={i} review={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl font-semibold mb-6">
            Join Our Satisfied Customers
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Experience the same quality service and craftsmanship that earned us these reviews. Get your free estimate
            today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="rounded-full">
                <ArrowRight className="w-4 h-4 mr-2" />
                Get Free Estimate
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="rounded-full bg-transparent">
              <Phone className="w-4 h-4 mr-2" />
              (815) 904-9777
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
