import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Post } from "@/components/Post";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, Users, MessageCircle, Hash, TrendingUp } from "lucide-react";

export default function Search() {
  const [location, setLocation] = useLocation();
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  // Get search query from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const q = urlParams.get("q");
    if (q) {
      setQuery(q);
    }
  }, [location]);

  // Search users
  const { data: users = [], isLoading: isLoadingUsers } = useQuery({
    queryKey: ["/api/users/search", query],
    queryFn: async () => {
      const response = await fetch(`/api/users/search/${query}`);
      if (!response.ok) throw new Error("Failed to search users");
      return response.json();
    },
    enabled: query.length > 2,
  });

  // Search posts
  const { data: posts = [], isLoading: isLoadingPosts } = useQuery({
    queryKey: ["/api/posts/search", query],
    queryFn: async () => {
      const response = await fetch(`/api/posts/search/${query}`);
      if (!response.ok) throw new Error("Failed to search posts");
      return response.json();
    },
    enabled: query.length > 2,
  });

  // Get authors for posts
  const { data: authors = {} } = useQuery({
    queryKey: ["/api/posts/authors", posts],
    queryFn: async () => {
      if (!posts.length) return {};
      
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
    enabled: posts.length > 0,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      const newUrl = `/search?q=${encodeURIComponent(query.trim())}`;
      setLocation(newUrl);
    }
  };

  const getInitials = (user: any) => {
    if (!user) return "U";
    const firstName = user.firstName || "";
    const lastName = user.lastName || "";
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "U";
  };

  const trendingTopics = [
    { hashtag: "#DeFi", posts: "12.5K", trend: "up" },
    { hashtag: "#NFTs", posts: "8.2K", trend: "up" },
    { hashtag: "#Ethereum", posts: "15.7K", trend: "up" },
    { hashtag: "#Web3Testing", posts: "892", trend: "up" },
    { hashtag: "#Blockchain", posts: "24.3K", trend: "up" },
  ];

  const isLoading = isLoadingUsers || isLoadingPosts;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20 lg:pb-8">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-2 sm:px-4 lg:px-8 py-4 lg:py-8">
        {/* Search Header */}
        <div className="mb-6 lg:mb-8">
          <form onSubmit={handleSearch} className="relative max-w-2xl">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 lg:h-5 lg:w-5" />
            <Input
              type="text"
              placeholder="Search posts, users, or topics..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 pr-4 py-2 lg:py-3 text-base lg:text-lg bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </form>
        </div>

        {!query || query.length < 3 ? (
          <div>
            {/* Trending Topics */}
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Trending Topics
                  </h2>
                </div>
                <div className="space-y-3">
                  {trendingTopics.map((topic) => (
                    <button
                      key={topic.hashtag}
                      onClick={() => {
                        setQuery(topic.hashtag);
                        setLocation(`/search?q=${encodeURIComponent(topic.hashtag)}`);
                      }}
                      className="w-full p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Hash className="h-4 w-4 text-gray-500" />
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {topic.hashtag}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {topic.posts} posts
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Trending
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Search Tips */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Search Tips
                </h3>
                <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-start space-x-2">
                    <span className="font-medium">•</span>
                    <span>Use hashtags to find posts about specific topics</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="font-medium">•</span>
                    <span>Search for users by their name or email</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="font-medium">•</span>
                    <span>Find posts containing specific keywords</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="font-medium">•</span>
                    <span>Use @ to search for specific users</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div>
            {/* Search Results */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Search Results for "{query}"
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Found {users.length} users and {posts.length} posts
              </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="users">Users ({users.length})</TabsTrigger>
                <TabsTrigger value="posts">Posts ({posts.length})</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="space-y-6">
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Users Section */}
                    {users.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                          <Users className="h-5 w-5 mr-2" />
                          Users
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {users.slice(0, 4).map((user: any) => (
                            <Card key={user.id}>
                              <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center space-x-3">
                                    <Avatar>
                                      <AvatarImage src={user.profileImageUrl || ""} />
                                      <AvatarFallback>{getInitials(user)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                      <div className="font-medium text-gray-900 dark:text-white">
                                        {user.firstName} {user.lastName}
                                      </div>
                                      <div className="text-sm text-gray-500 dark:text-gray-400">
                                        @{user.email?.split('@')[0]}
                                      </div>
                                      {user.bio && (
                                        <div className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                                          {user.bio}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setLocation(`/profile/${user.id}`)}
                                  >
                                    View Profile
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                        {users.length > 4 && (
                          <div className="text-center mt-4">
                            <Button
                              variant="outline"
                              onClick={() => setActiveTab("users")}
                            >
                              View All Users
                            </Button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Posts Section */}
                    {posts.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                          <MessageCircle className="h-5 w-5 mr-2" />
                          Posts
                        </h3>
                        <div className="space-y-6">
                          {posts.slice(0, 5).map((post: any) => (
                            <div key={post.id} className="cursor-pointer" onClick={() => setLocation(`/post/${post.id}`)}>
                              <Post
                                post={post}
                                author={authors[post.userId]}
                              />
                            </div>
                          ))}
                        </div>
                        {posts.length > 5 && (
                          <div className="text-center mt-4">
                            <Button
                              variant="outline"
                              onClick={() => setActiveTab("posts")}
                            >
                              View All Posts
                            </Button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* No Results */}
                    {!isLoading && users.length === 0 && posts.length === 0 && (
                      <div className="text-center py-12">
                        <SearchIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          No results found
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">
                          Try different keywords or check your spelling
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="users" className="space-y-4">
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : users.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {users.map((user: any) => (
                      <Card key={user.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Avatar>
                                <AvatarImage src={user.profileImageUrl || ""} />
                                <AvatarFallback>{getInitials(user)}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-gray-900 dark:text-white">
                                  {user.firstName} {user.lastName}
                                </div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                  @{user.email?.split('@')[0]}
                                </div>
                                {user.bio && (
                                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
                                    {user.bio}
                                  </div>
                                )}
                              </div>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setLocation(`/profile/${user.id}`)}
                            >
                              View Profile
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      No users found
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      Try different keywords or check your spelling
                    </p>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="posts" className="space-y-6">
                {isLoading ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : posts.length > 0 ? (
                  posts.map((post: any) => (
                    <div key={post.id} className="cursor-pointer" onClick={() => setLocation(`/post/${post.id}`)}>
                      <Post
                        post={post}
                        author={authors[post.userId]}
                      />
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      No posts found
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      Try different keywords or check your spelling
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </div>
  );
}
