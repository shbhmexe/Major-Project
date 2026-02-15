import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { education, skills, sectors, location } = await request.json();

        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey) {
            console.error('GROQ_API_KEY is not configured');
            return NextResponse.json({ success: false, message: 'AI configuration missing' }, { status: 500 });
        }

        const prompt = `
      You are an expert career counselor for Indian students. 
      Based on the user profile below, provide 3-5 highly relevant and personalized internship recommendations.
      Make the recommendations realistic for the Indian market.
      
      User Profile:
      - Education: ${education}
      - Skills: ${skills}
      - Preferred Sectors: ${sectors.join(', ')}
      - Preferred Location: ${location || 'Anywhere in India/Remote'}

      For each recommendation, return:
      1. id (numeric)
      2. title
      3. company (use realistic Indian companies like TCS, Infosys, Zomato, or high-growth startups)
      4. location (city or Remote)
      5. duration (e.g., "3 months", "6 months")
      6. stipend (realistic format like "₹15,000/month")
      7. sectors (array of strings)
      8. whyMatches (1-2 sentences explaining why this fits the user)
      9. skills (array of 4-6 specific skills needed)
      10. description (2 sentences about the role)
      11. remote (boolean)

      Return ONLY a JSON object with a "recommendations" key containing the array. No markdown, no conversational text.
    `;

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama-3.1-8b-instant',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful assistant that outputs only valid JSON.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                response_format: { type: 'json_object' },
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Groq API Error:', errorData);
            throw new Error('Failed to fetch from Groq AI');
        }

        const data = await response.json();
        const aiResponse = JSON.parse(data.choices[0].message.content);

        return NextResponse.json({
            success: true,
            recommendations: aiResponse.recommendations
        });

    } catch (error) {
        console.error('AI Recommendation Error:', error);
        return NextResponse.json({
            success: false,
            message: 'Failed to generate recommendations. Please try again later.'
        }, { status: 500 });
    }
}
