import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { TranslatorWorkbench } from '@/components/cultural/translator-workbench';

export const metadata: Metadata = {
  title: 'English ↔ Yorùbá AI Translator — TAV Language Hub',
  description:
    'Translate between English and Yorùbá with tonal diacritics, pronunciation guides, cultural context, and verified TAV Knowledge Library matches.',
};

export default function TranslatePage() {
  return (
    <div className="bg-[#F6F0E7] text-[#35251F] min-h-screen py-16 sm:py-24">
      <Container width="default" className="space-y-10">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Language Tools"
            title="English ↔ Yorùbá Translator"
            description="Combining TAV’s human-verified Knowledge Library with AI-assisted translation to preserve Yorùbá sub-dots (ẹ, ọ, ṣ), tone marks, and cultural nuance."
          />
        </div>

        <TranslatorWorkbench />
      </Container>
    </div>
  );
}
