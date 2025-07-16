import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Post } from "./Post";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { AlertCircle } from "lucide-react";

export function PostFeed() {
  const [page, setPage] = useState(0);
  const limit = 10;

  const { data: posts, isLoading, error, refetch } = useQuery({
    queryKey: ["/api/posts", { offset: page * limit, limit }],
    queryFn: async () => {
      const response = await fetch(`/api/posts?offset=${page * limit}&limit=${limit}`);
      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }
      return response.json();
    },
  });

  const { data: users = {} } = useQuery({
    queryKey: ["/api/users"],
    queryFn: async () => {
      if (!posts?.length) return {};
      
      const userIds = [...new Set(posts.map((post: any) => post.userId))];
      const userPromises = userIds.map(async (userId) => {
        const response = await fetch(`/api/users/${userId}`);
        if (response.ok) {
          const user = await response.json();
          return [userId, user];
        }
        return [userId, null];
      });
      
      const userEntries = await Promise.all(userPromises);
      return Object.fromEntries(userEntries);
    },
    enabled: !!posts?.length,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-8 space-y-4">
        <AlertCircle className="h-8 w-8 text-red-500" />
        <p className="text-gray-600 dark:text-gray-400">
          Failed to load posts. Please try again.
        </p>
        <Button onClick={() => refetch()} variant="outline">
          Retry
        </Button>
      </div>
    );
  }

  if (!posts?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-4">
        <p className="text-gray-600 dark:text-gray-400 text-center">
          No posts found. Be the first to share something!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="posts-feed">
      {posts.map((post: any) => (
        <Post
          key={post.id}
          post={post}
          author={users[post.userId]}
        />
      ))}
      
      {/* Load More Button */}
      <div className="text-center">
        <Button
          onClick={() => setPage(page + 1)}
          variant="outline"
          className="mt-4"
          data-testid="load-more"
        >
          Load More Posts
        </Button>
      </div>
    </div>
  );
}
