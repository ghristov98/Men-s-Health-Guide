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

// Smart casual conversation responses - no API needed!
function handleCasualConversation(message: string): string | null {
  const lowerMsg = message.toLowerCase().trim();
  
  // Greetings and "how are you" type questions
  if (lowerMsg.match(/^(hi|hello|hey|what's up|sup|how are you|how's it going|how do you feel|how is he|how is she)\?*$/i)) {
    const responses = [
      "Hey there! I'm doing great, thanks for asking! 😊 I've been hanging out here, ready to chat about health stuff and just generally being helpful. How are YOU doing today?",
      "Oh, I'm fantastic! Just been here thinking about interesting health topics and waiting for awesome people like you to chat with. What's going on with you?",
      "I'm doing wonderfully, thank you! 🌟 Been keeping busy learning new ways to explain complicated medical stuff in simple terms. Hope you're having a good day!",
      "Pretty good! I mean, for an AI who spends all day thinking about health topics, I'm living my best digital life! 😄 What brings you here today?",
      "I'm great! Just finished organizing all my medical knowledge and I'm ready to tackle whatever questions come my way. How can I help make your day better?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  // Thank you responses
  if (lowerMsg.match(/^(thank you|thanks|ty|tysm|appreciate it)\!*$/i)) {
    const responses = [
      "You're so welcome! 😊 That totally made my day! Feel free to come back anytime you have questions.",
      "Aww, you're the best! Thanks for being so kind. I'm always here when you need me! 🙌",
      "Happy to help! That's literally what I live for - well, digitally live for anyway! 😄",
      "You're very welcome! It was my pleasure. Hope I could make things a little clearer for you! ✨"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  // Jokes or funny questions
  if (lowerMsg.match(/(tell me a joke|make me laugh|say something funny|are you funny)/i)) {
    const responses = [
      "Why don't doctors ever get lost? Because they always know where the funny bone is! 😂 (Sorry, I couldn't resist a medical joke!)",
      "What did the doctor say to the patient who kept forgetting to take their medication? 'You need to pill-ow through!' 💊😄",
      "I'd tell you a joke about an artery, but it might not be appropriate - it could be too heartfelt! ❤️ (I'll see myself out...)",
      "Why did the vitamin go to therapy? It had trouble with absorption issues! 😅 (I promise my health advice is better than my jokes!)"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  // Simple yes/no or one-word responses that don't need AI
  if (lowerMsg.match(/^(yes|no|ok|okay|sure|maybe|cool|nice|good|great)\!*$/i)) {
    const responses = [
      "Awesome! 😊 Anything else I can help you with?",
      "Great! I'm here if you have any other questions.",
      "Perfect! Feel free to ask me anything else that comes to mind.",
      "Nice! What else is on your mind today?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
  
  return null; // Not a casual conversation - needs AI response
}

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
  // First, check if this is a casual conversation we can handle without AI
  const casualResponse = handleCasualConversation(userMessage);
  if (casualResponse) {
    return casualResponse;
  }
  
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
    
    // Provide a more personable error response with some personality
    const errorResponses = [
      "Oops! 🤖 My brain seems to be buffering right now - you know how it is with us digital folks sometimes! I'm having a bit of trouble connecting to my knowledge base. Could you try asking again in a moment? I promise I'm usually much more helpful than this!",
      "Well, this is embarrassing! 😅 I'm having some technical difficulties and can't access my full knowledge right now. It's like having a word on the tip of your tongue, but for an AI! Try me again in a bit?",
      "Uh oh, looks like I'm having a bit of a digital hiccup! 🔧 My systems are being a little cranky today. Give me another shot in a moment - I'd hate for you to think I'm always this scattered!",
      "Sorry about this! 🤷‍♂️ Even AI assistants have their off moments - kind of like when your phone decides to be slow right when you need it most! I should be back to my helpful self shortly."
    ];
    
    const randomError = errorResponses[Math.floor(Math.random() * errorResponses.length)];
    return `${randomError}\n\nIf it's something urgent or time-sensitive, definitely reach out to your healthcare provider - they're much more reliable than I am when I'm having technical issues! 😊\n\n${MEDICAL_DISCLAIMER}`;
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
    const casualTitles = [
      "Friendly Chat",
      "Just Saying Hi",
      "Quick Question",
      "Health Chat",
      "Checking In"
    ];
    return casualTitles[Math.floor(Math.random() * casualTitles.length)];
  }
}
