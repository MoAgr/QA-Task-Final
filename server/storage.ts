import {
  users,
  posts,
  likes,
  follows,
  comments,
  type User,
  type UpsertUser,
  type Post,
  type InsertPost,
  type Like,
  type InsertLike,
  type Follow,
  type InsertFollow,
  type Comment,
  type InsertComment,
  type InsertPostData,
  type UpdatePostData,
  type InsertCommentData,
  type UpdateUserData,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc, and, or, like, count, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, data: UpdateUserData): Promise<User>;
  searchUsers(query: string): Promise<User[]>;

  // Post operations
  createPost(userId: string, data: InsertPostData): Promise<Post>;
  getPost(id: number): Promise<Post | undefined>;
  updatePost(id: number, userId: string, data: UpdatePostData): Promise<Post>;
  deletePost(id: number, userId: string): Promise<void>;
  getUserPosts(userId: string, offset?: number, limit?: number): Promise<Post[]>;
  getPostsFeed(offset?: number, limit?: number): Promise<Post[]>;
  searchPosts(query: string, offset?: number, limit?: number): Promise<Post[]>;

  // Like operations
  likePost(userId: string, postId: number): Promise<Like>;
  unlikePost(userId: string, postId: number): Promise<void>;
  isPostLiked(userId: string, postId: number): Promise<boolean>;
  getPostLikes(postId: number): Promise<Like[]>;

  // Follow operations
  followUser(followerId: string, followingId: string): Promise<Follow>;
  unfollowUser(followerId: string, followingId: string): Promise<void>;
  isFollowing(followerId: string, followingId: string): Promise<boolean>;
  getFollowers(userId: string): Promise<User[]>;
  getFollowing(userId: string): Promise<User[]>;

  // Comment operations
  createComment(userId: string, data: InsertCommentData): Promise<Comment>;
  getPostComments(postId: number): Promise<Comment[]>;
  deleteComment(id: number, userId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    // SQLite doesn't have native upsert, so we'll use INSERT OR REPLACE
    const [user] = await db
      .insert(users)
      .values({
        ...userData,
        createdAt: userData.createdAt || Date.now(),
        updatedAt: Date.now(),
      })
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: Date.now(),
        },
      })
      .returning();
    return user;
  }

  async updateUser(id: string, data: UpdateUserData): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: Date.now() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async searchUsers(query: string): Promise<User[]> {
    return await db
      .select()
      .from(users)
      .where(
        or(
          like(users.firstName, `%${query}%`),
          like(users.lastName, `%${query}%`),
          like(users.email, `%${query}%`)
        )
      )
      .limit(20);
  }

  // Post operations
  async createPost(userId: string, data: InsertPostData): Promise<Post> {
    const [post] = await db
      .insert(posts)
      .values({ 
        ...data, 
        userId,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      })
      .returning();
    return post;
  }

  async getPost(id: number): Promise<Post | undefined> {
    const [post] = await db
      .select()
      .from(posts)
      .where(and(eq(posts.id, id), eq(posts.isDeleted, false)));
    return post;
  }

  async updatePost(id: number, userId: string, data: UpdatePostData): Promise<Post> {
    const [post] = await db
      .update(posts)
      .set({ ...data, updatedAt: Date.now() })
      .where(and(eq(posts.id, id), eq(posts.userId, userId), eq(posts.isDeleted, false)))
      .returning();
    return post;
  }

  async deletePost(id: number, userId: string): Promise<void> {
    await db
      .update(posts)
      .set({ isDeleted: true })
      .where(and(eq(posts.id, id), eq(posts.userId, userId)));
  }

  async getUserPosts(userId: string, offset = 0, limit = 20): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(and(eq(posts.userId, userId), eq(posts.isDeleted, false)))
      .orderBy(desc(posts.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getPostsFeed(offset = 0, limit = 20): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(eq(posts.isDeleted, false))
      .orderBy(desc(posts.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async searchPosts(query: string, offset = 0, limit = 20): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(
        and(
          like(posts.content, `%${query}%`),
          eq(posts.isDeleted, false)
        )
      )
      .orderBy(desc(posts.createdAt))
      .limit(limit)
      .offset(offset);
  }

  // Like operations
  async likePost(userId: string, postId: number): Promise<Like> {
    const [like] = await db
      .insert(likes)
      .values({ 
        userId, 
        postId,
        createdAt: Date.now(),
      })
      .returning();
    return like;
  }

  async unlikePost(userId: string, postId: number): Promise<void> {
    await db
      .delete(likes)
      .where(and(eq(likes.userId, userId), eq(likes.postId, postId)));
  }

  async isPostLiked(userId: string, postId: number): Promise<boolean> {
    const [like] = await db
      .select()
      .from(likes)
      .where(and(eq(likes.userId, userId), eq(likes.postId, postId)));
    return !!like;
  }

  async getPostLikes(postId: number): Promise<Like[]> {
    return await db
      .select()
      .from(likes)
      .where(eq(likes.postId, postId));
  }

  // Follow operations
  async followUser(followerId: string, followingId: string): Promise<Follow> {
    const [follow] = await db
      .insert(follows)
      .values({ 
        followerId, 
        followingId,
        createdAt: Date.now(),
      })
      .returning();
    return follow;
  }

  async unfollowUser(followerId: string, followingId: string): Promise<void> {
    await db
      .delete(follows)
      .where(and(eq(follows.followerId, followerId), eq(follows.followingId, followingId)));
  }

  async isFollowing(followerId: string, followingId: string): Promise<boolean> {
    const [follow] = await db
      .select()
      .from(follows)
      .where(and(eq(follows.followerId, followerId), eq(follows.followingId, followingId)));
    return !!follow;
  }

  async getFollowers(userId: string): Promise<User[]> {
    return await db
      .select({
        id: users.id,
        email: users.email,
        firstName: users.firstName,
        lastName: users.lastName,
        profileImageUrl: users.profileImageUrl,
        bio: users.bio,
        walletAddress: users.walletAddress,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      })
      .from(follows)
      .innerJoin(users, eq(follows.followerId, users.id))
      .where(eq(follows.followingId, userId));
  }

  async getFollowing(userId: string): Promise<User[]> {
    return await db
      .select({
        id: users.id,
        email: users.email,
        firstName: users.firstName,
        lastName: users.lastName,
        profileImageUrl: users.profileImageUrl,
        bio: users.bio,
        walletAddress: users.walletAddress,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      })
      .from(follows)
      .innerJoin(users, eq(follows.followingId, users.id))
      .where(eq(follows.followerId, userId));
  }

  // Comment operations
  async createComment(userId: string, data: InsertCommentData): Promise<Comment> {
    const [comment] = await db
      .insert(comments)
      .values({ 
        ...data, 
        userId,
        createdAt: Date.now(),
      })
      .returning();
    return comment;
  }

  async getPostComments(postId: number): Promise<Comment[]> {
    return await db
      .select()
      .from(comments)
      .where(and(eq(comments.postId, postId), eq(comments.isDeleted, false)))
      .orderBy(asc(comments.createdAt));
  }

  async deleteComment(id: number, userId: string): Promise<void> {
    await db
      .update(comments)
      .set({ isDeleted: true })
      .where(and(eq(comments.id, id), eq(comments.userId, userId)));
  }
}

export const storage = new DatabaseStorage();
