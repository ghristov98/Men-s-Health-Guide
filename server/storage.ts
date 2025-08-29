import {
  users,
  userBookmarks,
  chatConversations,
  chatMessages,
  type User,
  type UpsertUser,
  type UserBookmark,
  type InsertUserBookmark,
  type ChatConversation,
  type InsertChatConversation,
  type ChatMessage,
  type InsertChatMessage,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gt } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: { email: string; password: string; firstName?: string | null; lastName?: string | null }): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  makeUserAdmin(userId: string): Promise<User | undefined>;
  setVerificationToken(userId: string, token: string, expires: Date): Promise<void>;
  verifyEmail(token: string): Promise<User | null>;
  getUserByVerificationToken(token: string): Promise<User | null>;

  // Bookmark operations
  getUserBookmarks(userId: string): Promise<UserBookmark[]>;
  addBookmark(bookmark: InsertUserBookmark): Promise<UserBookmark>;
  removeBookmark(userId: string, contentId: string): Promise<void>;
  isBookmarked(userId: string, contentId: string): Promise<boolean>;

  // Chat operations
  getUserConversations(userId: string): Promise<ChatConversation[]>;
  createConversation(conversation: InsertChatConversation): Promise<ChatConversation>;
  getConversationMessages(conversationId: number): Promise<ChatMessage[]>;
  addMessage(message: InsertChatMessage): Promise<ChatMessage>;
  updateConversationTitle(conversationId: number, title: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(userData: { email: string; password: string; firstName?: string | null; lastName?: string | null }): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async makeUserAdmin(userId: string): Promise<User | null> {
    const [user] = await db
      .update(users)
      .set({ isAdmin: true, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user || null;
  }

  async setVerificationToken(userId: string, token: string, expires: Date): Promise<void> {
    await db
      .update(users)
      .set({ 
        verificationToken: token, 
        verificationTokenExpires: expires,
        updatedAt: new Date() 
      })
      .where(eq(users.id, userId));
  }

  async verifyEmail(token: string): Promise<User | null> {
    const [user] = await db
      .update(users)
      .set({ 
        emailVerified: true, 
        verificationToken: null, 
        verificationTokenExpires: null,
        updatedAt: new Date()
      })
      .where(and(
        eq(users.verificationToken, token),
        gt(users.verificationTokenExpires, new Date())
      ))
      .returning();
    return user || null;
  }

  async getUserByVerificationToken(token: string): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(and(
        eq(users.verificationToken, token),
        gt(users.verificationTokenExpires, new Date())
      ));
    return user || null;
  }

  // Bookmark operations
  async getUserBookmarks(userId: string): Promise<UserBookmark[]> {
    return await db
      .select()
      .from(userBookmarks)
      .where(eq(userBookmarks.userId, userId))
      .orderBy(desc(userBookmarks.createdAt));
  }

  async addBookmark(bookmark: InsertUserBookmark): Promise<UserBookmark> {
    const [newBookmark] = await db
      .insert(userBookmarks)
      .values(bookmark)
      .returning();
    return newBookmark;
  }

  async removeBookmark(userId: string, contentId: string): Promise<void> {
    await db
      .delete(userBookmarks)
      .where(
        and(
          eq(userBookmarks.userId, userId),
          eq(userBookmarks.contentId, contentId)
        )
      );
  }

  async isBookmarked(userId: string, contentId: string): Promise<boolean> {
    const [bookmark] = await db
      .select()
      .from(userBookmarks)
      .where(
        and(
          eq(userBookmarks.userId, userId),
          eq(userBookmarks.contentId, contentId)
        )
      );
    return !!bookmark;
  }

  // Chat operations
  async getUserConversations(userId: string): Promise<ChatConversation[]> {
    return await db
      .select()
      .from(chatConversations)
      .where(eq(chatConversations.userId, userId))
      .orderBy(desc(chatConversations.updatedAt));
  }

  async createConversation(conversation: InsertChatConversation): Promise<ChatConversation> {
    const [newConversation] = await db
      .insert(chatConversations)
      .values(conversation)
      .returning();
    return newConversation;
  }

  async getConversationMessages(conversationId: number): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(eq(chatMessages.conversationId, conversationId))
      .orderBy(chatMessages.createdAt);
  }

  async addMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const [newMessage] = await db
      .insert(chatMessages)
      .values(message)
      .returning();

    // Update conversation timestamp
    await db
      .update(chatConversations)
      .set({ updatedAt: new Date() })
      .where(eq(chatConversations.id, message.conversationId));

    return newMessage;
  }

  async updateConversationTitle(conversationId: number, title: string): Promise<void> {
    await db
      .update(chatConversations)
      .set({ title, updatedAt: new Date() })
      .where(eq(chatConversations.id, conversationId));
  }
}

export const storage = new DatabaseStorage();