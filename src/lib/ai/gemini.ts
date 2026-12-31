export interface GeminiTranslationPayload {
  translatedText: string;
  phoneticGuide?: string;
  tonePattern?: string;
  literalMeaning?: string;
  culturalNote?: string;
}

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return false;
  if (key.includes('your-gemini') || key.includes('xxxx')) return false;
  return true;
}

/**
 * Calls Google Gemini API (`gemini-2.5-flash`) server-side for bidirectional
 * English <-> Yorùbá translation with strict Yorùbá orthography and tone-mark instructions.
 */
export async function translateWithGemini({
  text,
  sourceLang,
  targetLang,
}: {
  text: string;
  sourceLang: 'en' | 'yo';
  targetLang: 'en' | 'yo';
}): Promise<GeminiTranslationPayload> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !isGeminiConfigured()) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }

  const direction =
    sourceLang === 'en' && targetLang === 'yo'
      ? 'English to Yorùbá'
      : 'Yorùbá to English';

  const systemPrompt = [
    'You are an expert Yorùbá linguist and educator for TAV Language Hub.',
    `Translate the user's text from ${direction}.`,
    'CRITICAL: All Yorùbá output MUST use standard Yorùbá orthography with accurate sub-dots (ẹ, Ẹ, ọ, Ọ, ṣ, Ṣ) and tonal diacritics (acute ´ for High/Mí, grave ` for Low/Dó, unmarked for Mid/Re). Never strip diacritics.',
    'Return ONLY a valid JSON object with these keys:',
    '- "translatedText" (string, required): the accurate translation',
    '- "phoneticGuide" (string, optional): syllable pronunciation guide for the Yorùbá phrase',
    '- "tonePattern" (string, optional): Dó / Re / Mí tone sequence if short phrase',
    '- "literalMeaning" (string, optional): literal word-for-word sense if idiomatic or honorific',
    '- "culturalNote" (string, optional): brief cultural/register note (e.g. polite Ẹ̀yin vs peer Ìwọ)',
  ].join('\n');

  const defaultModels = [
    'gemini-3.5-flash-lite',
    'gemini-2.5-flash-lite',
    'gemini-3-flash-preview',
  ];
  const models = process.env.GEMINI_MODEL
    ? [process.env.GEMINI_MODEL, ...defaultModels.filter((m) => m !== process.env.GEMINI_MODEL)]
    : defaultModels;

  let lastErrorMessage = 'Gemini translation service is temporarily busy.';

  for (const model of models) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        signal: AbortSignal.timeout(15000),
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text }],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        }),
      }
    );

    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      lastErrorMessage = `Gemini translation error: ${errBody?.error?.message || response.statusText}`;

      // Retry next fallback model on temporary demand spikes, rate limits, or retired model
      if ([404, 429, 503].includes(response.status)) {
        continue;
      }

      throw new Error(lastErrorMessage);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      lastErrorMessage = 'Empty response from Gemini translation API.';
      continue;
    }

    const parsed = JSON.parse(rawText) as GeminiTranslationPayload;
    if (!parsed.translatedText) {
      lastErrorMessage = 'Invalid translation structure returned by Gemini.';
      continue;
    }

    return parsed;
  }

  throw new Error(lastErrorMessage);
}
