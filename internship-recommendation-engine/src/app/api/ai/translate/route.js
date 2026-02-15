import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { texts, targetLanguage } = await request.json();
        const apiKey = process.env.GROQ_API_KEY;

        if (!apiKey) {
            return NextResponse.json({ success: false, message: 'Groq API key not configured' }, { status: 500 });
        }

        const languageNames = {
            hi: 'Hindi',
            gu: 'Gujarati',
            mr: 'Marathi',
            ta: 'Tamil',
            ur: 'Urdu',
            bn: 'Bengali',
            te: 'Telugu',
            kn: 'Kannada',
            ml: 'Malayalam',
            pa: 'Punjabi',
            en: 'English'
        };

        const targetLangName = languageNames[targetLanguage] || targetLanguage;

        const prompt = `Translate the following JSON object containing UI strings from English to ${targetLangName}. 
    
    CRITICAL RULES:
    1. Maintain the exact same JSON keys.
    2. Output ONLY the translated string for each value. 
    3. DO NOT include the original English text. 
    4. DO NOT repeat the translation.
    5. Preserve all placeholders like {count}, {name}, etc. exactly as they are.
    6. Return ONLY the translated JSON object.
    7. Do not add any explanations or extra text.

    Input JSON:
    ${JSON.stringify(texts, null, 2)}`;

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant',
                messages: [
                    { role: 'system', content: 'You are a professional translator. You output only valid JSON.' },
                    { role: 'user', content: prompt }
                ],
                response_format: { type: 'json_object' },
                temperature: 0.1,
                max_tokens: 8000,
            }),
        });

        if (!response.ok) {
            const error = await response.json();
            console.error('Groq Translation Error:', error);
            return NextResponse.json({ success: false, message: 'Translation failed' }, { status: 500 });
        }

        const data = await response.json();
        let translatedTexts;
        try {
            translatedTexts = JSON.parse(data.choices[0].message.content);
        } catch (parseError) {
            console.error('Failed to parse Groq response as JSON:', data.choices[0].message.content);
            return NextResponse.json({ success: false, message: 'Invalid translation format received' }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            translations: translatedTexts
        });

    } catch (error) {
        console.error('Translation Route Error:', error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
