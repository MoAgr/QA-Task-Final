import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Post } from "@/components/Post";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { 
  Edit, 
  MapPin, 
  Link as LinkIcon, 
  Calendar, 
  Users, 
  Heart,
  MessageCircle,
  User,
  Settings,
  Wallet
} from "lucide-react";

export default function Profile() {
  const { userId } = useParams<{ userId?: string }>();
  const { user: currentUser } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    firstName: "",
    lastName: "",
    bio: "",
    walletAddress: "",
  });

  const profileUserId = userId || currentUser?.id;
  const isOwnProfile = !userId || userId === currentUser?.id;

  // Fetch user profile
  const { data: profileUser, isLoading: isLoadingUser } = useQuery({
    queryKey: ["/api/users", profileUserId],
    queryFn: async () => {
      const response = await fetch(`/api/users/${profileUserId}`);
      if (!response.ok) throw new Error("User not found");
      return response.json();
    },
    enabled: !!profileUserId,
  });

  // Fetch user posts
  const { data: posts = [], isLoading: isLoadingPosts } = useQuery({
    queryKey: ["/api/users", profileUserId, "posts"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${profileUserId}/posts`);
      if (!response.ok) throw new Error("Failed to fetch posts");
      return response.json();
    },
    enabled: !!profileUserId,
  });

  // Fetch followers
  const { data: followers = [] } = useQuery({
    queryKey: ["/api/users", profileUserId, "followers"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${profileUserId}/followers`);
      if (!response.ok) throw new Error("Failed to fetch followers");
      return response.json();
    },
    enabled: !!profileUserId,
  });

  // Fetch following
  const { data: following = [] } = useQuery({
    queryKey: ["/api/users", profileUserId, "following"],
    queryFn: async () => {
      const response = await fetch(`/api/users/${profileUserId}/following`);
      if (!response.ok) throw new Error("Failed to fetch following");
      return response.json();
    },
    enabled: !!profileUserId,
  });

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("PUT", "/api/users/profile", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", profileUserId] });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      setIsEditing(false);
      toast({
        title: "Success",
        description: "Profile updated successfully!",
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
        description: "Failed to update profile",
        variant: "destructive",
      });
    },
  });

  // Follow/unfollow mutation
  const followMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", `/api/users/${profileUserId}/follow`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", profileUserId, "followers"] });
      queryClient.invalidateQueries({ queryKey: ["/api/users", profileUserId, "following"] });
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
        description: "Failed to follow/unfollow user",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (profileUser && isOwnProfile) {
      setEditData({
        firstName: profileUser.firstName || "",
        lastName: profileUser.lastName || "",
        bio: profileUser.bio || "",
        walletAddress: profileUser.walletAddress || "",
      });
    }
  }, [profileUser, isOwnProfile]);

  const handleSaveProfile = () => {
    updateProfileMutation.mutate(editData);
  };

  const getInitials = (user: any) => {
    if (!user) return "U";
    const firstName = user.firstName || "";
    const lastName = user.lastName || "";
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "U";
  };

  const isFollowing = followers.some((follower: any) => follower.id === currentUser?.id);

  if (isLoadingUser) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (!profileUser) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navigation />
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              User Not Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              The user you're looking for doesn't exist.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-start md:space-x-6 space-y-4 md:space-y-0">
              <Avatar className="w-24 h-24 mx-auto md:mx-0">
                <AvatarImage src={profileUser.profileImageUrl || ""} />
                <AvatarFallback className="text-xl">
                  {getInitials(profileUser)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {profileUser.firstName} {profileUser.lastName}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                      @{profileUser.email?.split('@')[0]}
                    </p>
                  </div>
                  
                  <div className="flex space-x-2 mt-4 md:mt-0">
                    {isOwnProfile ? (
                      <Button
                        onClick={() => setIsEditing(!isEditing)}
                        variant="outline"
                        className="flex items-center space-x-2"
                      >
                        <Edit className="h-4 w-4" />
                        <span>Edit Profile</span>
                      </Button>
                    ) : (
                      <Button
                        onClick={() => followMutation.mutate()}
                        disabled={followMutation.isPending}
                        className={`flex items-center space-x-2 ${
                          isFollowing
                            ? "bg-gray-500 hover:bg-gray-600"
                            : "bg-blue-600 hover:bg-blue-700"
                        } text-white`}
                      >
                        <Users className="h-4 w-4" />
                        <span>{isFollowing ? "Following" : "Follow"}</span>
                      </Button>
                    )}
                  </div>
                </div>
                
                {profileUser.bio && (
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {profileUser.bio}
                  </p>
                )}
                
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>
                      Joined {new Date(profileUser.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {profileUser.walletAddress && (
                    <div className="flex items-center space-x-1">
                      <Wallet className="h-4 w-4" />
                      <span className="font-mono text-xs">
                        {profileUser.walletAddress.slice(0, 6)}...
                        {profileUser.walletAddress.slice(-4)}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="flex justify-center md:justify-start space-x-6 mt-4">
                  <div className="text-center">
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {following.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Following
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {followers.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Followers
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {posts.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Posts
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Edit Profile Form */}
        {isEditing && isOwnProfile && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Edit Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={editData.firstName}
                    onChange={(e) => setEditData({ ...editData, firstName: e.target.value })}
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={editData.lastName}
                    onChange={(e) => setEditData({ ...editData, lastName: e.target.value })}
                    placeholder="Enter your last name"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  value={editData.bio}
                  onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                  placeholder="Tell us about yourself"
                  className="min-h-[100px]"
                />
              </div>
              
              <div>
                <Label htmlFor="walletAddress">Wallet Address</Label>
                <Input
                  id="walletAddress"
                  value={editData.walletAddress}
                  onChange={(e) => setEditData({ ...editData, walletAddress: e.target.value })}
                  placeholder="0x..."
                  className="font-mono"
                />
              </div>
              
              <div className="flex space-x-2">
                <Button
                  onClick={handleSaveProfile}
                  disabled={updateProfileMutation.isPending}
                  className="flex items-center space-x-2"
                >
                  {updateProfileMutation.isPending ? (
                    <LoadingSpinner size="sm" />
                  ) : (
                    <span>Save Changes</span>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Profile Content */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="followers">Followers</TabsTrigger>
            <TabsTrigger value="following">Following</TabsTrigger>
          </TabsList>
          
          <TabsContent value="posts" className="space-y-6">
            {isLoadingPosts ? (
              <div className="flex justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : posts.length > 0 ? (
              posts.map((post: any) => (
                <Post key={post.id} post={post} author={profileUser} />
              ))
            ) : (
              <div className="text-center py-12">
                <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  No posts yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {isOwnProfile ? "Share your first post!" : "This user hasn't posted anything yet."}
                </p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="followers" className="space-y-4">
            {followers.length > 0 ? (
              followers.map((follower: any) => (
                <Card key={follower.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={follower.profileImageUrl || ""} />
                          <AvatarFallback>{getInitials(follower)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {follower.firstName} {follower.lastName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            @{follower.email?.split('@')[0]}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  No followers yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  When people follow this user, they'll appear here.
                </p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="following" className="space-y-4">
            {following.length > 0 ? (
              following.map((user: any) => (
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
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Not following anyone yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  When this user follows people, they'll appear here.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
