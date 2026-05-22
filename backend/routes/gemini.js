const express = require('express');
const router = express.Router();

// Install: npm install @google/generative-ai
const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const client = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

function ensureGeminiConfigured(res) {
  if (client) return true;

  res.status(503).json({
    error: 'Gemini integration is not configured',
    message: 'Add GEMINI_API_KEY to your backend environment variables to enable AI routes.'
  });
  return false;
}

// ─── GENERATE PRODUCT DESCRIPTION ──────────────────────
// Endpoint: POST /api/gemini/generate-description
// Generates rich product descriptions for any product
router.post('/generate-description', async (req, res) => {
  try {
    if (!ensureGeminiConfigured(res)) return;

    const { productName, category, price } = req.body;

    if (!productName) {
      return res.status(400).json({ error: 'Product name required' });
    }

    const model = client.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Generate a compelling and professional product description for an e-commerce website for the following product:

Product Name: ${productName}
Category: ${category || 'General'}
Price Range: ₹${price || 'Variable'}

Requirements:
- Keep it concise (2-3 sentences)
- Highlight key benefits and features
- Make it enticing for customers
- Professional tone
- Include why customers should buy this product

Please provide only the description text, no additional formatting.`;

    const result = await model.generateContent(prompt);
    const description = result.response.text();

    res.json({
      success: true,
      productName,
      description,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Gemini Description Error:', error);
    res.status(500).json({
      error: 'Failed to generate description',
      message: error.message
    });
  }
});

// ─── GENERATE PRODUCT IMAGE PROMPT ──────────────────────
// Endpoint: POST /api/gemini/generate-image-prompt
// Generates detailed image prompts for product images
// Use with image generation service like DALL-E or Stable Diffusion
router.post('/generate-image-prompt', async (req, res) => {
  try {
    if (!ensureGeminiConfigured(res)) return;

    const { productName, category } = req.body;

    if (!productName) {
      return res.status(400).json({ error: 'Product name required' });
    }

    const model = client.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Generate a detailed image generation prompt for creating a professional product photo for an e-commerce website.

Product: ${productName}
Category: ${category || 'General'}

Requirements for the image prompt:
- Describe the product in detail
- Include lighting suggestions
- Include background suggestions
- Include professional photography style
- Make it suitable for e-commerce use
- Include color palette suggestions

Format the response as a detailed, specific prompt that can be used with AI image generators like DALL-E or Stable Diffusion. Make it vivid and detailed.`;

    const result = await model.generateContent(prompt);
    const imagePrompt = result.response.text();

    res.json({
      success: true,
      productName,
      imagePrompt,
      usage: 'Use this prompt with image generation services like DALL-E, Midjourney, or Stable Diffusion',
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Gemini Image Prompt Error:', error);
    res.status(500).json({
      error: 'Failed to generate image prompt',
      message: error.message
    });
  }
});

// ─── GENERATE PRODUCT REVIEWS ──────────────────────
// Endpoint: POST /api/gemini/generate-review
// Generates realistic customer reviews for products
router.post('/generate-review', async (req, res) => {
  try {
    if (!ensureGeminiConfigured(res)) return;

    const { productName, category } = req.body;

    if (!productName) {
      return res.status(400).json({ error: 'Product name required' });
    }

    const model = client.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Generate a realistic and detailed customer review for the following product:

Product: ${productName}
Category: ${category || 'General'}

Requirements:
- Write as a real customer review (1st person)
- Include both pros and cons
- Add specific details about usage
- Be authentic and natural
- Length: 3-4 sentences
- Include a rating suggestion (out of 5)
- Make it varies - sometimes very positive, sometimes balanced

Format: 
Review: [your review text]
Rating: [X/5]
Verified Buyer: Yes`;

    const result = await model.generateContent(prompt);
    const review = result.response.text();

    res.json({
      success: true,
      productName,
      review,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Gemini Review Error:', error);
    res.status(500).json({
      error: 'Failed to generate review',
      message: error.message
    });
  }
});

// ─── GENERATE PRODUCT RECOMMENDATIONS ──────────────────────
// Endpoint: POST /api/gemini/generate-recommendations
// Generates product recommendation suggestions based on user preferences
router.post('/generate-recommendations', async (req, res) => {
  try {
    if (!ensureGeminiConfigured(res)) return;

    const { userPreferences, budget, category } = req.body;

    if (!userPreferences && !budget && !category) {
      return res.status(400).json({
        error: 'At least one of userPreferences, budget, or category required'
      });
    }

    const model = client.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Generate personalized product recommendations for an e-commerce customer with the following preferences:

User Preferences: ${userPreferences || 'General shopping'}
Budget: ₹${budget || 'Not specified'}
Preferred Category: ${category || 'Any'}

Requirements:
- Suggest 5 types of products
- Keep each suggestion brief (one line)
- Include estimated price range for each
- Give reasons why they might like each product
- Make recommendations practical and realistic

Format:
1. Product Type | Price Range | Why you'll like it
2. Product Type | Price Range | Why you'll like it
...etc`;

    const result = await model.generateContent(prompt);
    const recommendations = result.response.text();

    res.json({
      success: true,
      recommendations,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Gemini Recommendations Error:', error);
    res.status(500).json({
      error: 'Failed to generate recommendations',
      message: error.message
    });
  }
});

// ─── AI CHAT FOR PRODUCT ASSISTANCE ──────────────────────
// Endpoint: POST /api/gemini/product-assistant
// AI chat for helping customers find products
router.post('/product-assistant', async (req, res) => {
  try {
    if (!ensureGeminiConfigured(res)) return;

    const { message, context = 'General product inquiry' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message required' });
    }

    const model = client.getGenerativeModel({ model: 'gemini-pro' });

    const systemPrompt = `You are a helpful e-commerce product assistant for Preferra store. You help customers find products, answer questions about products, and provide shopping assistance.

Context: ${context}

Be helpful, friendly, and provide specific product suggestions when relevant. Keep responses concise and actionable.`;

    const result = await model.generateContent({
      contents: [
        {
          role: 'user',
          parts: [{ text: systemPrompt + '\n\nCustomer: ' + message }]
        }
      ]
    });

    const response = result.response.text();

    res.json({
      success: true,
      userMessage: message,
      assistantResponse: response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Gemini Chat Error:', error);
    res.status(500).json({
      error: 'Failed to get assistant response',
      message: error.message
    });
  }
});

// ─── ANALYZE PRODUCT QUALITY ──────────────────────
// Endpoint: POST /api/gemini/analyze-product
// Analyzes product specifications and provides insights
router.post('/analyze-product', async (req, res) => {
  try {
    if (!ensureGeminiConfigured(res)) return;

    const { productName, specifications, pricePoint } = req.body;

    if (!productName) {
      return res.status(400).json({ error: 'Product name required' });
    }

    const model = client.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `Analyze this product and provide insights:

Product: ${productName}
Specifications: ${specifications || 'Not provided'}
Price Point: ₹${pricePoint || 'Not specified'}

Please provide:
1. Value for Money Assessment (Good/Fair/Excellent/Poor)
2. Key Strengths (2-3 points)
3. Potential Concerns (if any)
4. Best For (target customer)
5. Comparison Tier (Budget/Mid-range/Premium/Luxury)

Format your response clearly with sections.`;

    const result = await model.generateContent(prompt);
    const analysis = result.response.text();

    res.json({
      success: true,
      productName,
      analysis,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Gemini Analysis Error:', error);
    res.status(500).json({
      error: 'Failed to analyze product',
      message: error.message
    });
  }
});

module.exports = router;
