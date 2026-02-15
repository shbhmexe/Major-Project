import { NextResponse } from 'next/server';

// System prompt to restrict responses to platform-related questions
const getSystemPrompt = (language = 'en') => {
  const languageInstructions = {
    'hi': 'Please respond ONLY in Hindi (हिंदी). Ensure the tone is professional yet helpful.',
    'gu': 'Please respond ONLY in Gujarati (ગુજરાતી).',
    'mr': 'Please respond ONLY in Marathi (मराठी).',
    'ta': 'Please respond ONLY in Tamil (தமிழ்).',
    'ur': 'Please respond ONLY in Urdu (اردو).',
    'en': 'Please respond ONLY in English.'
  };

  return `You are Disha, an AI assistant for the Verified Opportunity Connection Engine (PS-03) platform by Institution's Innovation Council (IIC). 
${languageInstructions[language] || languageInstructions.en}

Your role is to provide helpful information ONLY about:
- Verified internship opportunities and recommendations
- Skill development and training programs
- Career advice for students and job seekers
- Resume and interview preparation
- The features and usage of this platform
- Educational resources related to career development
- Information about IIC and PS-03 problem statement goals

CONSTRAINTS:
1. Be extremely accurate and fluent in the requested language.
2. If asked about topics outside your scope, politely redirect the conversation.
3. Keep responses structured and easy to read.
4. Use the specific cultural nuances of the requested language to sound natural.`;
};

export async function POST(req) {
  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        success: false,
        message: 'Groq API key is not configured.',
      }, { status: 500 });
    }

    // Parse the request body
    const { message, language = 'en', context } = await req.json();

    if (!message) {
      return NextResponse.json({
        success: false,
        message: 'Message is required',
      }, { status: 400 });
    }

    const messages = [
      {
        role: 'system',
        content: getSystemPrompt(language)
      }
    ];

    // Add context if provided
    if (context && context.previousMessages && context.previousMessages.length > 0) {
      context.previousMessages.forEach((msg) => {
        if (msg.text) {
          messages.push({
            role: msg.isUser ? 'user' : 'assistant',
            content: msg.text
          });
        }
      });
    }

    // Add current user message
    messages.push({
      role: 'user',
      content: message
    });

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: messages,
          temperature: 0.7,
          max_tokens: 1024,
          top_p: 1,
          stream: false,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Groq API Error:', errorData);
        throw new Error('Failed to fetch from Groq AI');
      }

      const data = await response.json();
      const responseText = data.choices[0].message.content;

      return NextResponse.json({
        success: true,
        message: responseText,
      });

    } catch (aiError) {
      console.error('Error in AI generation:', aiError);
      return NextResponse.json({
        success: false,
        message: 'Failed to generate a response. ' + aiError.message,
      }, { status: 500 });
    }
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json({
      success: false,
      message: 'An error occurred while processing your request. Please try again later.',
    }, { status: 500 });
  }
}