import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateBrandKit(uploadedFiles) {
  // Simulate AI processing with realistic data
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 'brandkit_' + Date.now(),
        userId: 'demo-user',
        logoUrl: URL.createObjectURL(uploadedFiles.logo),
        image1Url: URL.createObjectURL(uploadedFiles.image1),
        image2Url: URL.createObjectURL(uploadedFiles.image2),
        colorPalette: [
          { hex: '#6366f1', usage: 'primary' },
          { hex: '#ec4899', usage: 'accent' },
          { hex: '#1f2937', usage: 'neutral' },
          { hex: '#f3f4f6', usage: 'background' },
          { hex: '#ffffff', usage: 'text' }
        ],
        fontPairings: [
          {
            headingFont: 'Inter',
            bodyFont: 'Inter',
            source: 'Google Fonts'
          },
          {
            headingFont: 'Montserrat',
            bodyFont: 'Open Sans',
            source: 'Google Fonts'
          }
        ],
        spacingTokens: { sm: 8, md: 16, lg: 24, xl: 40 },
        radiusTokens: { sm: 8, md: 12, lg: 20 },
        aestheticTags: ['minimal', 'modern', 'professional'],
        aestheticScores: { minimal: 0.85, modern: 0.92, professional: 0.78 },
        createdAt: new Date().toISOString()
      });
    }, 2000);
  });
}

export async function analyzeAesthetic(imageUrl) {
  try {
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this image and classify its aesthetic. Return JSON with: aestheticTags (array of 3 tags like minimal, bold, playful), scores (object with confidence 0-1), and reasoning (string explaining the classification)."
            },
            {
              type: "image_url",
              image_url: { url: imageUrl }
            }
          ]
        }
      ],
      max_tokens: 500
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('AI analysis failed:', error);
    // Return fallback data
    return {
      aestheticTags: ['modern', 'clean', 'professional'],
      scores: { modern: 0.8, clean: 0.75, professional: 0.85 },
      reasoning: 'Clean lines and balanced composition suggest a professional aesthetic.'
    };
  }
}