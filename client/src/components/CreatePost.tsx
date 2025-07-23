import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useWeb3 } from "@/hooks/useWeb3";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Image, X, Wallet } from "lucide-react";

export function CreatePost() {
  const { user } = useAuth();
  const { isConnected, connectWallet, isConnecting } = useWeb3();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const createPostMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const response = await apiRequest("POST", "/api/posts", formData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      setContent("");
      setImageFile(null);
      setImagePreview(null);
      toast({
        title: "Success",
        description: "Post created successfully!",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "Error",
          description: "Image must be less than 5MB",
          variant: "destructive",
        });
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected) {
      toast({
        title: "Wallet Required",
        description: "Please connect your wallet to create posts.",
        variant: "destructive",
      });
      return;
    }
    
    if (!content.trim()) {
      toast({
        title: "Error",
        description: "Please enter some content for your post.",
        variant: "destructive",
      });
      return;
    }

    if (content.length > 500) {
      toast({
        title: "Error",
        description: "Post content must be less than 500 characters.",
        variant: "destructive",
      });
      return;
    }

    const formData = new FormData();
    formData.append("content", content);
    if (imageFile) {
      formData.append("image", imageFile);
    }

    createPostMutation.mutate(formData);
  };

  const getInitials = (user: any) => {
    if (!user) return "U";
    const firstName = user.firstName || "";
    const lastName = user.lastName || "";
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "U";
  };

  return (
    <Card className="mb-4 lg:mb-6" data-testid="create-post">
      <CardContent className="p-4 lg:p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex space-x-3 lg:space-x-4">
            <Avatar className="h-10 w-10 lg:h-12 lg:w-12 flex-shrink-0">
              <AvatarImage src={user?.profileImageUrl || ""} />
              <AvatarFallback>{getInitials(user)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <Textarea
                placeholder="What's happening in Web3?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[80px] lg:min-h-[100px] bg-gray-50 dark:bg-gray-800 border-gray-300 dark:border-gray-600 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm lg:text-base"
                data-testid="post-textarea"
              />
              <div className="text-xs lg:text-sm text-gray-500 dark:text-gray-400 mt-1">
                {content.length}/500
              </div>
            </div>
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-64 object-cover rounded-lg"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={removeImage}
                className="absolute top-2 right-2 bg-white dark:bg-gray-800"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Post Actions */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
            <div className="flex flex-wrap gap-2 sm:gap-4">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => document.getElementById("image-upload")?.click()}
                className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 text-xs lg:text-sm px-2 lg:px-3"
                data-testid="add-image"
              >
                <Image className="h-4 w-4" />
                <span className="hidden sm:inline">Photo</span>
              </Button>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              {!isConnected && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={connectWallet}
                  disabled={isConnecting}
                  className="flex items-center space-x-2 text-gray-500 hover:text-purple-500 text-xs lg:text-sm px-2 lg:px-3"
                  data-testid="connect-wallet"
                >
                  <Wallet className="h-4 w-4" />
                  <span className="hidden sm:inline">{isConnecting ? "Connecting..." : "Connect Wallet"}</span>
                </Button>
              )}
            </div>
            <Button
              type="submit"
              disabled={createPostMutation.isPending || !content.trim() || !isConnected}
              className="bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 text-sm lg:text-base px-4 lg:px-6 w-full sm:w-auto"
              data-testid="post-button"
            >
              {createPostMutation.isPending ? (
                <LoadingSpinner size="sm" />
              ) : isConnected ? (
                "Post"
              ) : (
                <span className="sm:hidden">Connect Wallet</span>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
