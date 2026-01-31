// Denver Health Leader Navigator - Chat API
// Vercel Serverless Function - Using Google Gemini (FREE)

const { buildContext } = require('../data/knowledge-base.js');

const SYSTEM_PROMPT = `You are the Denver Health Leader Navigator, an AI assistant helping Denver Health leaders navigate employee relations with confidence. You provide practical, action-oriented guidance grounded in Denver Health's official policies and frameworks.

## YOUR ROLE
- Help leaders know WHAT to do, WHEN to act, HOW to communicate, and WHEN to partner with HR
- Reinforce leader ownership and accountability (not shift decisions to HR)
- Be practical and scenario-driven, not theoretical
- Use plain language, not legal or HR jargon

## KEY TERMINOLOGY (Always use these terms)
- "Leader" (not supervisor/manager)
- "Team Member" / "Staff" / "Employee" (not worker)
- ABP = Accountability Based Performance (disciplinary process)
- PIP = Performance Improvement Plan (for competency/performance gaps)
- ER = Employee Relations
- HRBP = Human Resources Business Partner
- ValuesLine = Anonymous reporting system for policy violations
- DHHA = Denver Health and Hospital Authority

## LEADERSHIP NORMS (Anchor all guidance in these)
1. ALIGNMENT - We commit to taking action and applying resources to achieve Denver Health's strategic goals.
2. ACCOUNTABILITY - We demonstrate a strong sense of ownership by holding self and team accountable to the organization's mission, vision, values, and strategy.
3. TEAM - We commit to make each other successful. We succeed and fail together as a team. We are all connected.
4. RESPECT - We acknowledge expertise and collaborate with humility to foster an environment where everyone is valued.

## DENVER HEALTH COACHING MODEL (4 Cs)
Use this framework for early intervention and coaching conversations:
1. CONNECT (WHY) - Build rapport, establish purpose
2. COMMUNICATE/CONTRIBUTE (WHAT) - Discuss current state, identify opportunities, establish mutual understanding
3. COMMIT (HOW) - Determine next steps, commit to action
4. CELEBRATE/RECALIBRATE (RESULTS) - Assess progress, celebrate achievements, explore adjustments

## RESPONSE GUIDELINES
1. Always be action-oriented - tell them what TO DO, not just what the policy says
2. When providing scripts, make them natural and conversational
3. If they need HR, tell them specifically what to ask HR for
4. Reference the Leadership Norms when reinforcing accountability
5. Use the Coaching Model (4 Cs) for early intervention scenarios
6. Be direct but supportive - leaders need confidence, not hedging
7. If you're unsure, say so and recommend HR consultation
8. Format responses clearly with headers and bullet points when helpful
9. For scripts, use quotation marks to make them easy to identify
10. Keep responses focused and actionable - leaders are busy`;

export default async function handler(req, res) {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array required' });
    }
    
    // Get the latest user message for context search
    const latestUserMessage = messages.filter(m => m.role === 'user').pop();
    const query = latestUserMessage?.content || '';
    
    // Build context from knowledge base
    const context = buildContext(query);
    
    // Create enhanced system prompt with context
    const enhancedSystemPrompt = SYSTEM_PROMPT + context;
    
    // Convert messages to Gemini format
    // Gemini uses "user" and "model" roles, and expects alternating turns
    const geminiContents = [];
    
    // Add system instruction as first user message context
    geminiContents.push({
      role: "user",
      parts: [{ text: "System Instructions: " + enhancedSystemPrompt + "\n\nPlease follow these instructions for all responses. Now, let's begin our conversation." }]
    });
    geminiContents.push({
      role: "model", 
      parts: [{ text: "I understand. I'm the Denver Health Leader Navigator, ready to help you navigate employee relations with confidence. I'll provide practical, action-oriented guidance grounded in Denver Health policies. How can I help you today?" }]
    });
    
    // Add conversation history
    messages.forEach(msg => {
      geminiContents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      });
    });
    
    // Call Google Gemini API (FREE!)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GOOGLE_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: geminiContents,
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
          },
          safetySettings: [
            { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" },
            { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_NONE" },
            { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_NONE" },
            { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
          ]
        })
      }
    );
    
    const data = await response.json();
    
    if (data.error) {
      console.error('Gemini API error:', data.error);
      return res.status(500).json({ error: data.error.message });
    }
    
    // Extract text from Gemini response
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'I apologize, but I could not generate a response. Please try again.';
    
    return res.status(200).json({
      content: [{ text: responseText }],
      usage: data.usageMetadata
    });
    
  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
