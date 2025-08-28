import OpenAI from "openai";
import { storage } from "../storage";
import { guideContent } from "./guideContent";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

const MEDICAL_DISCLAIMER = `
IMPORTANT MEDICAL DISCLAIMER: This information is for educational purposes only and should not replace professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider for personalized medical recommendations. This AI assistant provides general educational information about PDE5 inhibitor non-responsiveness and should not be used for self-diagnosis or treatment decisions.
`;

const SYSTEM_PROMPT = `You are a medical education AI assistant specializing in PDE5 inhibitor non-responsiveness. Your role is to provide evidence-based educational information to healthcare providers and patients.

Key guidelines:
1. Always include appropriate medical disclaimers
2. Provide accurate, evidence-based information
3. Encourage consultation with healthcare providers
4. Focus on educational content, not specific medical advice
5. Reference the guide content when relevant
6. Be professional and empathetic
7. Clearly distinguish between general information and personalized medical advice

Available guide sections:
- Overview: Basic understanding of PDE5i non-responsiveness
- Contributing Factors: Cardiovascular, psychological, and physiological factors
- Management Strategies: Evidence-based optimization approaches
- Treatment Optimization: Advanced strategies for enhancing effectiveness
- Advanced Interventions: Alternative and adjunctive therapies
- Alternative Treatments: Non-PDE5i therapeutic options

Always end responses with the medical disclaimer.`;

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

Guide Content Context:
${JSON.stringify(contextContent, null, 2)}

Current conversation context: This is ${conversationHistory.length > 0 ? 'a continuing' : 'a new'} conversation about PDE5 inhibitor non-responsiveness education.`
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
      max_tokens: 800,
      temperature: 0.7,
    });

    const aiResponse = response.choices[0].message.content || "I apologize, but I couldn't generate a response at this time.";
    
    // Ensure medical disclaimer is included
    const finalResponse = aiResponse.includes('MEDICAL DISCLAIMER') 
      ? aiResponse 
      : `${aiResponse}\n\n${MEDICAL_DISCLAIMER}`;

    return finalResponse;

  } catch (error) {
    console.error("Error generating AI response:", error);
    
    return `I apologize, but I'm experiencing technical difficulties and cannot provide a response right now. Please try again later or consult with a healthcare provider for medical questions.

${MEDICAL_DISCLAIMER}`;
  }
}

export async function generateConversationTitle(firstMessage: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: "Generate a concise, descriptive title (max 50 characters) for a medical education conversation based on the user's first message. Focus on the main topic or question."
        },
        {
          role: "user",
          content: firstMessage
        }
      ],
      max_tokens: 20,
      temperature: 0.3,
    });

    return response.choices[0].message.content?.trim() || "Medical Education Chat";
  } catch (error) {
    console.error("Error generating conversation title:", error);
    return "Medical Education Chat";
  }
}
