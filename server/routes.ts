import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { guideContent, searchGuideContent } from "./services/guideContent";
import { generateAIResponse } from "./services/aiService";
import { insertUserBookmarkSchema, insertChatMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Guide content routes
  app.get('/api/guide/content', async (req, res) => {
    try {
      const { section } = req.query;
      const content = section ? (guideContent as any)[section as string] : guideContent;
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      console.error("Error fetching guide content:", error);
      res.status(500).json({ message: "Failed to fetch content" });
    }
  });

  app.get('/api/guide/sections', async (req, res) => {
    try {
      const sections = Object.keys(guideContent).map(key => {
        const section = (guideContent as any)[key];
        return {
          id: key,
          title: section.title,
          description: section.description,
          readTime: section.readTime,
          lastUpdated: section.lastUpdated
        };
      });
      res.json(sections);
    } catch (error) {
      console.error("Error fetching guide sections:", error);
      res.status(500).json({ message: "Failed to fetch sections" });
    }
  });

  // Search routes
  app.get('/api/search', async (req, res) => {
    try {
      const { q } = req.query;
      if (!q || typeof q !== 'string') {
        return res.status(400).json({ message: "Search query required" });
      }
      
      const results = searchGuideContent(q);
      res.json({ results, query: q });
    } catch (error) {
      console.error("Error searching content:", error);
      res.status(500).json({ message: "Failed to search content" });
    }
  });

  // Bookmark routes
  app.get('/api/bookmarks', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookmarks = await storage.getUserBookmarks(userId);
      res.json(bookmarks);
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
      res.status(500).json({ message: "Failed to fetch bookmarks" });
    }
  });

  app.post('/api/bookmarks', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const bookmarkData = insertUserBookmarkSchema.parse({
        ...req.body,
        userId
      });
      
      // Check if already bookmarked
      const isBookmarked = await storage.isBookmarked(userId, bookmarkData.contentId);
      if (isBookmarked) {
        return res.status(409).json({ message: "Content already bookmarked" });
      }
      
      const bookmark = await storage.addBookmark(bookmarkData);
      res.status(201).json(bookmark);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid bookmark data", errors: error.errors });
      }
      console.error("Error creating bookmark:", error);
      res.status(500).json({ message: "Failed to create bookmark" });
    }
  });

  app.delete('/api/bookmarks/:contentId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { contentId } = req.params;
      await storage.removeBookmark(userId, contentId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing bookmark:", error);
      res.status(500).json({ message: "Failed to remove bookmark" });
    }
  });

  app.get('/api/bookmarks/check/:contentId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { contentId } = req.params;
      const isBookmarked = await storage.isBookmarked(userId, contentId);
      res.json({ isBookmarked });
    } catch (error) {
      console.error("Error checking bookmark:", error);
      res.status(500).json({ message: "Failed to check bookmark" });
    }
  });

  // Chat routes
  app.get('/api/chat/conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getUserConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  app.get('/api/chat/conversations/:id/messages', isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const messages = await storage.getConversationMessages(parseInt(id));
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post('/api/chat/message', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { message, conversationId } = req.body;
      
      if (!message) {
        return res.status(400).json({ message: "Message content required" });
      }

      let currentConversationId = conversationId;
      
      // Create new conversation if none provided
      if (!currentConversationId) {
        const conversation = await storage.createConversation({
          userId,
          title: message.substring(0, 50) + (message.length > 50 ? '...' : '')
        });
        currentConversationId = conversation.id;
      }

      // Save user message
      const userMessage = await storage.addMessage({
        conversationId: currentConversationId,
        role: 'user',
        content: message
      });

      // Generate AI response
      const aiResponse = await generateAIResponse(message, currentConversationId);
      
      // Save AI message
      const aiMessage = await storage.addMessage({
        conversationId: currentConversationId,
        role: 'assistant',
        content: aiResponse
      });

      res.json({
        conversationId: currentConversationId,
        userMessage,
        aiMessage
      });
    } catch (error) {
      console.error("Error processing chat message:", error);
      res.status(500).json({ message: "Failed to process message" });
    }
  });

  // Admin routes
  app.post('/api/admin/make-admin/:userId', isAuthenticated, async (req: any, res) => {
    try {
      const requestingUser = await storage.getUser(req.user.claims.sub);
      if (!requestingUser?.isAdmin) {
        return res.status(403).json({ message: "Admin access required" });
      }
      
      const { userId } = req.params;
      const user = await storage.makeUserAdmin(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Error making user admin:", error);
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
