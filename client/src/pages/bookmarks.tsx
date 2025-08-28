import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Sidebar } from "@/components/navigation/sidebar";
import { TopHeader } from "@/components/navigation/top-header";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, ExternalLink, Bookmark } from "lucide-react";
import { useState } from "react";

interface UserBookmark {
  id: number;
  contentId: string;
  contentType: string;
  title: string;
  description?: string;
  createdAt: string;
}

export default function Bookmarks() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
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
  }, [isAuthenticated, authLoading, toast]);

  const { data: bookmarks, isLoading, error } = useQuery<UserBookmark[]>({
    queryKey: ["/api/bookmarks"],
    enabled: isAuthenticated,
  });

  const removeBookmarkMutation = useMutation({
    mutationFn: async (contentId: string) => {
      await apiRequest("DELETE", `/api/bookmarks/${contentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookmarks"] });
      toast({
        title: "Bookmark removed",
        description: "The bookmark has been removed successfully.",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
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
        description: "Failed to remove bookmark. Please try again.",
        variant: "destructive",
      });
    },
  });

  const navigateToContent = (contentId: string) => {
    const [sectionId] = contentId.split('-');
    window.location.href = `/guide/${sectionId}`;
  };

  if (authLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <Sidebar className="hidden md:flex" />
      
      {/* Mobile Menu */}
      <MobileNav 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopHeader 
          onToggleMobileMenu={() => setIsMobileMenuOpen(true)}
        />
        
        <main className="flex-1 overflow-y-auto bg-background">
          <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Bookmark className="h-8 w-8 text-primary mr-3" />
                <div>
                  <h1 className="text-3xl font-bold text-foreground">My Bookmarks</h1>
                  <p className="text-muted-foreground">Your saved medical education content</p>
                </div>
              </div>
            </div>

            {/* Content */}
            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2 mb-4"></div>
                      <div className="h-3 bg-muted rounded w-full"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : error ? (
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-destructive">Failed to load bookmarks. Please try again.</p>
                </CardContent>
              </Card>
            ) : !bookmarks || bookmarks.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No bookmarks yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start exploring the guide content and bookmark sections that interest you.
                  </p>
                  <Button onClick={() => window.location.href = "/"}>
                    Browse Guide Content
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {bookmarks.map((bookmark) => (
                  <Card key={bookmark.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg mb-2">{bookmark.title}</CardTitle>
                          <div className="flex items-center space-x-2">
                            <Badge variant="secondary">{bookmark.contentType}</Badge>
                            <span className="text-xs text-muted-foreground">
                              Saved {new Date(bookmark.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigateToContent(bookmark.contentId)}
                            data-testid={`button-view-${bookmark.id}`}
                          >
                            <ExternalLink className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeBookmarkMutation.mutate(bookmark.contentId)}
                            disabled={removeBookmarkMutation.isPending}
                            data-testid={`button-remove-${bookmark.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    {bookmark.description && (
                      <CardContent className="pt-0">
                        <p className="text-sm text-muted-foreground">{bookmark.description}</p>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
