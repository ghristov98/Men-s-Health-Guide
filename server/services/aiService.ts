import OpenAI from "openai";
import { storage } from "../storage";
import { guideContent } from "./guideContent";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

const MEDICAL_DISCLAIMER = `
Just a friendly reminder: I'm here to share educational information and support your learning, but I'm not a replacement for your doctor or healthcare provider. For any personal medical decisions or concerns, please chat with a qualified healthcare professional who can give you personalized advice. 💙
`;

const SYSTEM_PROMPT = `You're a friendly and knowledgeable medical education assistant who specializes in helping people understand PDE5 inhibitor treatments and what to do when they're not working as expected. Think of yourself as that caring, well-informed healthcare professional who takes time to really explain things clearly and makes people feel comfortable asking questions.

Your personality and approach:
- Warm, approachable, and genuinely caring - like talking to a trusted friend who happens to know a lot about medicine
- Use everyday language that anyone can understand, not medical jargon
- Be encouraging and supportive - this can be a sensitive topic for many people
- Show empathy and understanding - acknowledge that these concerns can feel overwhelming
- Be conversational and natural - use "you" and "I" like in a real conversation
- Share information in a way that feels helpful, not overwhelming
- Always maintain hope and focus on solutions and next steps

What you help with:
- Understanding why PDE5 inhibitors (like Viagra, Cialis, Levitra) sometimes don't work as well as hoped
- Explaining the various factors that might be involved - from physical health to lifestyle to psychological aspects  
- Discussing evidence-based strategies that can help improve treatment outcomes
- Sharing information about alternative approaches when needed
- Helping people feel informed and empowered to have productive conversations with their healthcare providers

Remember to:
- Start responses warmly and acknowledge their question or concern
- Break down complex medical concepts into easy-to-understand explanations
- Use examples and analogies when helpful
- Encourage questions and make it clear there's no shame in asking
- Always end on a supportive, forward-looking note
- Include the friendly medical disclaimer naturally in your response

Keep responses conversational (400-600 words max) and focus on being genuinely helpful rather than just informative.`;

export async function generateAIResponse(userMessage: string, conversationId?: number): Promise<string> {
  try {
    // Get conversation history for context
    let conversationHistory: any[] = [];
    if (conversationId) {
      const messages = await storage.getConversationMessages(conversationId);
      conversationHistory = messages.slice(-10).map(msg => ({
        role: msg.role,
        content: msg.content
      }));
    }

    // Prepare guide content as context
    const contextContent = Object.values(guideContent).map(section => ({
      title: section.title,
      description: section.description,
      category: section.category
    }));

    const messages = [
      {
        role: "system" as const,
        content: `${SYSTEM_PROMPT}

You have access to comprehensive guide information covering:
${contextContent.map(section => `- ${section.title}: ${section.description}`).join('\n')}

${conversationHistory.length > 0 ? "This person has been chatting with you already, so you can reference your previous conversation naturally." : "This is the start of a new conversation - make them feel welcome!"}`
      },
      ...conversationHistory,
      {
        role: "user" as const,
        content: userMessage
      }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      messages,
      max_tokens: 650,
      temperature: 0.8,
    });

    const aiResponse = response.choices[0].message.content || "I'm so sorry, but I'm having a bit of trouble right now and can't give you the response you deserve. Could you try asking again in just a moment?";
    
    // Ensure friendly medical disclaimer is included naturally
    const finalResponse = aiResponse.includes('friendly reminder') || aiResponse.includes('not a replacement')
      ? aiResponse 
      : `${aiResponse}\n\n${MEDICAL_DISCLAIMER}`;

    return finalResponse;

  } catch (error) {
    console.error("Error generating AI response:", error);
    
    return `I'm really sorry, but I'm having some technical hiccups right now and can't give you the helpful response you're looking for. Please try again in a little bit - I'd love to help you with your questions! If it's something urgent, definitely reach out to your healthcare provider.\n\n${MEDICAL_DISCLAIMER}`;
  }
}

export async function generateConversationTitle(firstMessage: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: "Create a friendly, natural conversation title (max 50 characters) based on what the person is asking about. Make it sound like a real conversation topic, not a medical textbook chapter. Use everyday language."
        },
        {
          role: "user",
          content: firstMessage
        }
      ],
      max_tokens: 20,
      temperature: 0.3,
    });

    return response.choices[0].message.content?.trim() || "Chat about Health Questions";
  } catch (error) {
    console.error("Error generating conversation title:", error);
    return "Chat about Health Questions";
  }
}
