import type { ReceiptItem } from '../types';

interface GeminiReceiptData {
  storeName: string;
  date: string;
  items: ReceiptItem[];
  total: number;
  suggestedCategory: string;
}

const PROMPT = `Przeanalizuj ten polski paragon/rachunek. Zwróć dane w formacie JSON:
{
  "storeName": "nazwa sklepu",
  "date": "YYYY-MM-DD",
  "items": [{ "name": "nazwa produktu", "quantity": 1, "price": 0.00, "total": 0.00 }],
  "total": 0.00,
  "suggestedCategory": "jedna z: Jedzenie, Transport, Rozrywka, Dom, Zdrowie, Inne"
}
Jeśli nie możesz odczytać jakiejś wartości, użyj rozsądnego domyślnego. Data w formacie ISO. Ceny w PLN.`;

const CATEGORY_MAP: Record<string, string> = {
  'Jedzenie': 'jedzenie',
  'Transport': 'transport',
  'Rozrywka': 'rozrywka',
  'Dom': 'dom',
  'Zdrowie': 'zdrowie',
  'Inne': 'inne',
};

export async function analyzeReceipt(
  imageBase64: string,
  apiKey: string
): Promise<GeminiReceiptData & { categoryId: string }> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: PROMPT },
              { inlineData: { mimeType: 'image/jpeg', data: imageBase64 } },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
        },
      }),
    }
  );

  if (!response.ok) {
    if (response.status === 401) throw new Error('Nieprawidłowy klucz API');
    if (response.status === 429) throw new Error('Zbyt wiele żądań. Spróbuj ponownie za chwilę.');
    throw new Error(`Błąd API: ${response.status}`);
  }

  const json = await response.json();
  const text = json.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) throw new Error('Brak odpowiedzi od AI');

  const data: GeminiReceiptData = JSON.parse(text);
  const categoryId = CATEGORY_MAP[data.suggestedCategory] || 'inne';

  return { ...data, categoryId };
}
