import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, BookOpen, Volume2, Clock, ShieldCheck, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';

export const metadata: Metadata = {
  title: 'About TAV Language Hub — Purpose & Methodology',
  description:
    'Learn about TAV Language Hub’s mission to provide structured, self-paced Yorùbá language education with tonal accuracy and lifetime course access.',
  openGraph: {
    title: 'About TAV Language Hub — Purpose & Methodology',
    description:
      'Learn about TAV Language Hub’s mission to provide structured, self-paced Yorùbá language education with tonal accuracy and lifetime course access.',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#F6F0E7] text-[#35251F]">
      {/* 1. Page Header */}
      <section className="pt-20 pb-16 lg:pt-28 lg:pb-24 border-b border-[#E8D9C9]">
        <Container width="narrow">
          <SectionHeading
            eyebrow="About TAV Language Hub"
            title="A Dedicated Space for Authentic Yorùbá Learning"
            description="Created to bridge heritage, community, and conversational fluency through structured, self-paced language education."
            align="center"
          />
        </Container>
      </section>

      {/* 2. Purpose & Why Learning Yorùbá Matters */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9] bg-white">
        <Container width="narrow">
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Our Purpose
              </span>
              <h2 className="text-3xl font-serif font-bold text-[#35251F]">
                Bridging Generations and Global Communities
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-[#82745F] leading-relaxed pt-2">
                <p>
                  Language is the primary vessel of culture, family history, and personal identity. Across the world, millions of people desire to connect with their Yorùbá heritage, speak with elders and loved ones, or engage with West African culture on a meaningful level.
                </p>
                <p>
                  Yet structured, high-quality learning resources are often fragmented. TAV Language Hub was established to provide a dedicated home for Yorùbá education—organized logically, explained clearly, and accessible to anyone regardless of geographical location.
                </p>
              </div>
            </div>

            <div className="border-t border-[#E8D9C9] pt-10 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Why Yorùbá Matters
              </span>
              <h2 className="text-3xl font-serif font-bold text-[#35251F]">
                A Tonal Language Rich in Heritage and Wisdom
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-[#82745F] leading-relaxed pt-2">
                <p>
                  Yorùbá is spoken by over 45 million people in West Africa and celebrated throughout the global African diaspora. It is distinguished by its tonal registers, where pitch variation actively defines meaning, and its rich tradition of proverbs (*òwe*) that convey communal philosophy and moral insight.
                </p>
                <p>
                  Learning Yorùbá unlocks an understanding of cultural norms, relational honorifics, and the profound worldview embedded within everyday spoken pleasantries.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. TAV's Learning Approach */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9] bg-[#EFE8DE]/60">
        <Container width="default">
          <SectionHeading
            eyebrow="Our Approach"
            title="How We Approach Language Education"
            description="Our curriculum is grounded in linguistic principles that prioritize phonetics, tonal accuracy, and real-world comprehension."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 sm:mt-16">
            <div className="p-8 rounded-xl bg-white border border-[#E8D9C9] shadow-sm space-y-4">
              <div className="h-11 w-11 rounded-lg bg-[#E8D9C9] text-[#B96549] flex items-center justify-center shrink-0">
                <Volume2 className="h-5 w-5" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">
                Tones Taught Directly
              </h3>
              <p className="text-sm text-[#82745F] leading-relaxed">
                We do not gloss over tonal accents. Every word is taught with its corresponding pitch notation (Dó, Re, Mí) so you speak with accuracy from day one.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-white border border-[#E8D9C9] shadow-sm space-y-4">
              <div className="h-11 w-11 rounded-lg bg-[#E8D9C9] text-[#B96549] flex items-center justify-center shrink-0">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">
                Modular Recorded Progression
              </h3>
              <p className="text-sm text-[#82745F] leading-relaxed">
                Courses are organized into bite-sized video and audio modules. You can pause, review, and repeat any lesson as many times as necessary.
              </p>
            </div>

            <div className="p-8 rounded-xl bg-white border border-[#E8D9C9] shadow-sm space-y-4">
              <div className="h-11 w-11 rounded-lg bg-[#E8D9C9] text-[#B96549] flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#35251F]">
                Permanent Lifetime Ownership
              </h3>
              <p className="text-sm text-[#82745F] leading-relaxed">
                Every course is a one-time purchase with non-expiring lifetime access. Learn at your own pace without the anxiety of subscription expirations.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. What Students Can Expect */}
      <section className="py-20 lg:py-28 border-b border-[#E8D9C9] bg-white">
        <Container width="narrow">
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
                Platform Experience
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F]">
                What You Can Expect as a Student
              </h2>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 p-5 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/30">
                <CheckCircle2 className="h-5 w-5 text-[#B96549] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-base text-[#35251F]">
                    Distraction-Free Environment
                  </h4>
                  <p className="text-sm text-[#82745F] mt-1 leading-relaxed">
                    A clean, focused interface designed solely for language immersion without intrusive popups or clutter.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/30">
                <CheckCircle2 className="h-5 w-5 text-[#B96549] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-base text-[#35251F]">
                    Authentic Orthography Standard
                  </h4>
                  <p className="text-sm text-[#82745F] mt-1 leading-relaxed">
                    Strict adherence to standard Yorùbá orthography (*Àkọtọ́ Òde-òní*), including underdots (ẹ, ọ, ṣ) and tone accents.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl border border-[#E8D9C9] bg-[#F6F0E7]/30">
                <CheckCircle2 className="h-5 w-5 text-[#B96549] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif font-bold text-base text-[#35251F]">
                    Protected Learning Resources
                  </h4>
                  <p className="text-sm text-[#82745F] mt-1 leading-relaxed">
                    Downloadable reference PDFs, vocabulary guides, and audio samples provided directly within each lesson module.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Final CTA */}
      <section className="py-20 lg:py-28 bg-[#EFE8DE]/70">
        <Container width="narrow">
          <div className="text-center space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#B96549]">
              Explore the Curriculum
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#35251F]">
              Begin Your Yorùbá Education
            </h2>
            <p className="text-base sm:text-lg text-[#82745F] max-w-xl mx-auto leading-relaxed">
              Explore our published courses, review curriculum outlines, and start learning at your own pace.
            </p>
            <div className="pt-2">
              <Link href="/courses">
                <Button variant="primary" size="lg" className="gap-2 text-base px-8 shadow-sm hover:shadow">
                  View Course Catalogue <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
