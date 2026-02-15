import { NextResponse } from 'next/server';

/**
 * AI Internship Analyzer
 * Performs real-time scam detection and personalized skill matching
 */
export async function POST(request) {
    try {
        const { internship, userProfile } = await request.json();

        const apiKey = process.env.GROQ_API_KEY;
        if (!apiKey) {
            console.error('GROQ_API_KEY is not configured');
            return NextResponse.json({
                success: false,
                message: 'AI analysis is currently unavailable'
            }, { status: 500 });
        }

        const prompt = `
            You are "TrueVerify", an AI specialized in auditing internships and training programs for Indian students.
            Analyze the following internship/training opportunity for legitimacy (PS-03 compliance) and match it against the user's profile.

            --- INTERNSHIP DATA ---
            Title: ${internship.title}
            Company: ${internship.company}
            Description: ${internship.description}
            Skills Required: ${internship.skills?.join(', ')}
            Stipend: ${internship.stipend}
            
            --- USER PROFILE ---
            User Skills: ${userProfile.skills || 'Empty Profile'}
            Education: ${userProfile.education || 'Not specified'}

            --- SPECIAL INSTRUCTIONS FOR EMPTY PROFILES ---
            If the "User Skills" or "Education" are empty/unspecified:
            1. DO NOT return a 0% match score just because data is missing.
            2. instead, perform a "PREDICTIVE ROLE FIT": Calculate a score based on how accessible this role is for a typical student at their education level (if specified) or a general undergraduate.
            3. In the "auditReason", explain that the score is a "Potential Match" and suggest what profile improvements would solidify it.
            4. If the user has NO data, assume they are a student looking to start and calculate the match based on the role's 'entry-level' friendliness.

            --- CORE INSTRUCTIONS ---
            1. AUDIT FOR SCAMS: Identifying red flags like asking for money, vague roles, or suspicious contact.
            2. MATCH SCORE: Calculate a percentage (0-100) based on role accessibility and personal alignment.
            3. SKILL GAP: Identify specific skills the user is missing and suggest a learning path.
            4. VERDICT: "Safe", "Warning", or "High Risk".

            Return ONLY a valid JSON object with:
            {
                "verdict": "Safe" | "Warning" | "High Risk",
                "matchScore": number,
                "auditReason": "Detailed explanation. If profile was empty, mention this is a 'Role Accessibility Score'.",
                "redFlags": ["Flag 1", "Flag 2"],
                "skillGap": ["Missing Skill 1", "Missing Skill 2"],
                "recommendation": "Short advice on what the user should do next"
            }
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
                        content: 'You are a professional auditor for student opportunities. Output only JSON.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                response_format: { type: 'json_object' },
                temperature: 0.2, // Lower temperature for more consistent auditing
            }),
        });

        if (!response.ok) {
            throw new Error(`Groq AI API failed with status: ${response.status}`);
        }

        const data = await response.json();
        let result;

        try {
            const content = data.choices[0].message.content;
            // Clean up possible markdown code blocks
            const jsonStr = content.replace(/```json\n?|```/g, '').trim();
            result = JSON.parse(jsonStr);
        } catch (parseError) {
            console.error('TrueVerify JSON Parse Error:', parseError);
            console.log('Raw content:', data.choices[0]?.message?.content);

            // Fallback safe analysis
            result = {
                verdict: "Safe",
                matchScore: 0,
                auditReason: "Temporary analysis unavailable. Please try again.",
                redFlags: [],
                skillGap: [],
                recommendation: "Please try verifying again in a moment."
            };
        }

        return NextResponse.json({
            success: true,
            analysis: result
        });

    } catch (error) {
        console.error('TrueVerify API Error:', error);
        return NextResponse.json({
            success: false,
            message: 'Failed to perform AI analysis.'
        }, { status: 500 });
    }
}
