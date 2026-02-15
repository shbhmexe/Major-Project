import { NextResponse } from 'next/server';

/**
 * AI Internship List Generator
 * Generates a list of realistic, verified-style internships based on user profile
 */
export async function POST(request) {
    try {
        const { userProfile } = await request.json();

        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey) {
            console.error('GROQ_API_KEY is not configured');
            return NextResponse.json({
                success: false,
                message: 'AI generation is currently unavailable'
            }, { status: 500 });
        }

        const prompt = `
            You are an expert recruiter for Indian students and the Institution's Innovation Council (IIC).
            Generate a list of 6 highly realistic and diverse internship/training opportunities for Indian students.
            
            User Profile Context (if available):
            - Skills: ${userProfile?.skills || 'General (Tech, Marketing, Science)'}
            - Education: ${userProfile?.education || 'Undergraduate/Graduate'}

            For each internship, provide:
            1. id (unique number)
            2. title (e.g., "Full Stack Web Dev", "Content Marketing", "Data Analyst")
            3. company (Realistic Indian companies like Tata, Reliance, Swiggy, or startups)
            4. location (Indian cities or 'Remote')
            5. duration (e.g., "3 months", "6 months")
            6. stipend (Realistic, e.g., "₹15,000/month")
            7. type (e.g., "Full-time", "Part-time", "Contract")
            8. description (2 sentences about the role)
            9. skills (Array of 4-6 specific skills)
            10. sectors (Array of 2-3 sectors)
            11. deadline (A date in YYYY-MM-DD format, 15-30 days from now)
            12. verified (boolean, set true for all)

            Return ONLY a valid JSON object with an "internships" key containing the array.
            No markdown, no conversation.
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
                        content: 'You are a career data generator. Output only JSON.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                response_format: { type: 'json_object' },
                temperature: 0.8,
            }),
        });

        if (!response.ok) {
            throw new Error(`Groq AI API failed with status: ${response.status}`);
        }

        const data = await response.json();
        let result;

        try {
            const content = data.choices[0].message.content;
            // Clean up possible markdown code blocks if the LLM ignored the "ONLY JSON" instruction
            const jsonStr = content.replace(/```json\n?|```/g, '').trim();
            result = JSON.parse(jsonStr);
        } catch (parseError) {
            console.error('AI JSON Parse Error:', parseError);
            console.log('Raw content:', data.choices[0]?.message?.content);
            // Fallback to empty internships if AI fails
            result = { internships: [] };
        }

        return NextResponse.json({
            success: true,
            internships: result.internships || []
        });

    } catch (error) {
        console.error('AI Internship Generation Error:', error);
        return NextResponse.json({
            success: false,
            message: 'Failed to generate internships.'
        }, { status: 500 });
    }
}
