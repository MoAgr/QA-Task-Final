import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useDebounce } from "@/hooks/use-debounce";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [, setLocation] = useLocation();
  const debouncedQuery = useDebounce(query, 500);

  const { data: users, isLoading: isLoadingUsers } = useQuery({
    queryKey: ["/api/users/search", debouncedQuery],
    enabled: debouncedQuery.length > 2,
    queryFn: async () => {
      const response = await fetch(`/api/users/search/${debouncedQuery}`);
      if (!response.ok) throw new Error("Failed to search users");
      return response.json();
    },
  });

  const { data: posts, isLoading: isLoadingPosts } = useQuery({
    queryKey: ["/api/posts/search", debouncedQuery],
    enabled: debouncedQuery.length > 2,
    queryFn: async () => {
      const response = await fetch(`/api/posts/search/${debouncedQuery}`);
      if (!response.ok) throw new Error("Failed to search posts");
      return response.json();
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setLocation(`/search?q=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.length > 0);
  };

  const clearSearch = () => {
    setQuery("");
    setIsOpen(false);
  };

  const selectUser = (userId: string) => {
    setLocation(`/profile/${userId}`);
    setIsOpen(false);
    setQuery("");
  };

  const getInitials = (user: any) => {
    const firstName = user.firstName || "";
    const lastName = user.lastName || "";
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "U";
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-testid="search-container"]')) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" data-testid="search-container">
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          type="text"
          placeholder="Search posts, users, or topics..."
          value={query}
          onChange={handleInputChange}
          className="pl-10 pr-10 w-full bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          data-testid="search-input"
        />
        {query && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 h-auto"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </form>

      {/* Search Results Dropdown */}
      {isOpen && debouncedQuery.length > 2 && (
        <Card className="absolute top-full mt-2 w-full max-w-md z-50 shadow-lg">
          <CardContent className="p-4">
            {(isLoadingUsers || isLoadingPosts) && (
              <div className="flex items-center justify-center py-4">
                <LoadingSpinner />
              </div>
            )}

            {!isLoadingUsers && !isLoadingPosts && (
              <div className="space-y-4">
                {users && users.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Users
                    </h4>
                    <div className="space-y-2">
                      {users.slice(0, 3).map((user: any) => (
                        <button
                          key={user.id}
                          onClick={() => selectUser(user.id)}
                          className="w-full flex items-center space-x-3 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.profileImageUrl || ""} />
                            <AvatarFallback>{getInitials(user)}</AvatarFallback>
                          </Avatar>
                          <div className="text-left">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {user.email}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {posts && posts.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Posts
                    </h4>
                    <div className="space-y-2">
                      {posts.slice(0, 3).map((post: any) => (
                        <div
                          key={post.id}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer"
                          onClick={() => {
                            setLocation(`/post/${post.id}`);
                            setIsOpen(false);
                            setQuery("");
                          }}
                        >
                          <div className="text-sm text-gray-900 dark:text-white line-clamp-2">
                            {post.content}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {(!users || users.length === 0) && (!posts || posts.length === 0) && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                    No results found
                  </p>
                )}

                <Button
                  onClick={handleSearch}
                  className="w-full mt-4"
                  variant="outline"
                >
                  View all results
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
