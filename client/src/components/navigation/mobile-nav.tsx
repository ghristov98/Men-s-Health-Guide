import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { 
  UserRound, 
  Home, 
  List, 
  Swords, 
  Settings, 
  Zap, 
  Route, 
  Search, 
  Bookmark, 
  Bot, 
  UsersRound, 
  BarChart, 
  LogOut,
  Crown
} from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  currentSection?: string;
}

interface UserBookmark {
  id: number;
  contentId: string;
  title: string;
}

export function MobileNav({ isOpen, onClose, currentSection = "overview" }: MobileNavProps) {
  const { user } = useAuth();
  
  const { data: bookmarks } = useQuery<UserBookmark[]>({
    queryKey: ["/api/bookmarks"],
  });

  const bookmarkCount = bookmarks?.length || 0;

  const sections = [
    { id: "overview", title: "Overview", icon: Home },
    { id: "factors", title: "Contributing Factors", icon: List },
    { id: "strategies", title: "Management Strategies", icon: Swords },
    { id: "optimization", title: "Optimization", icon: Settings },
    { id: "interventions", title: "Interventions", icon: Zap },
    { id: "alternatives", title: "Alternatives", icon: Route },
  ];

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
      window.location.reload();
    } catch (error) {
      console.error("Logout error:", error);
      window.location.href = "/";
    }
  };

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    if (!firstName && !lastName) return "U";
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  };

  const getDisplayName = (firstName?: string | null, lastName?: string | null, email?: string | null) => {
    if (firstName || lastName) {
      return `${firstName || ""} ${lastName || ""}`.trim();
    }
    return email || "User";
  };

  const handleNavigation = (href: string) => {
    onClose();
    window.location.href = href;
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="left" className="w-80 p-0">
        <div className="flex flex-col h-full bg-sidebar">
          <SheetHeader className="p-4 border-b border-sidebar-border">
            <div className="flex items-center">
              <UserRound className="h-8 w-8 text-sidebar-primary mr-3" />
              <div>
                <SheetTitle className="text-lg font-semibold text-sidebar-foreground">
                  Men's Health
                </SheetTitle>
                <p className="text-xs text-muted-foreground">PDE5i Guide</p>
              </div>
            </div>
          </SheetHeader>

          {/* User profile section */}
          <div className="p-4 border-b border-sidebar-border">
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-sidebar-primary flex items-center justify-center">
                <span className="text-sm font-medium text-sidebar-primary-foreground">
                  {getInitials(user?.firstName, user?.lastName)}
                </span>
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-sidebar-foreground truncate">
                  {getDisplayName(user?.firstName, user?.lastName, user?.email)}
                </p>
                <div className="flex items-center mt-1">
                  <span className="text-xs text-muted-foreground">Healthcare Provider</span>
                  {user?.isAdmin && (
                    <Badge variant="secondary" className="ml-2 text-xs">
                      <Crown className="h-3 w-3 mr-1" />
                      Admin
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation menu */}
          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            {/* Guide sections */}
            <div>
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Guide Sections
              </h3>
              <div className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => handleNavigation(section.id === "overview" ? "/" : `/guide/${section.id}`)}
                    className={cn(
                      "w-full group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      currentSection === section.id
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                    data-testid={`mobile-nav-${section.id}`}
                  >
                    <section.icon className="mr-3 h-4 w-4" />
                    {section.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Tools section */}
            <div className="mt-6">
              <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Tools
              </h3>
              <div className="space-y-1">
                <button
                  className="w-full text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors"
                  data-testid="mobile-nav-search"
                >
                  <Search className="mr-3 h-4 w-4" />
                  Search Guide
                </button>
                <button
                  onClick={() => handleNavigation("/bookmarks")}
                  className="w-full text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors"
                  data-testid="mobile-nav-bookmarks"
                >
                  <Bookmark className="mr-3 h-4 w-4" />
                  My Bookmarks
                  {bookmarkCount > 0 && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      {bookmarkCount}
                    </Badge>
                  )}
                </button>
                <button
                  className="w-full text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors"
                  data-testid="mobile-nav-ai-assistant"
                >
                  <Bot className="mr-3 h-4 w-4" />
                  AI Assistant
                  <span className="ml-auto h-2 w-2 bg-accent rounded-full"></span>
                </button>
              </div>
            </div>

            {/* Admin section (conditional) */}
            {user?.isAdmin && (
              <div className="mt-6">
                <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                  Administration
                </h3>
                <div className="space-y-1">
                  <button
                    onClick={() => handleNavigation("/admin")}
                    className="w-full text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors"
                    data-testid="mobile-nav-admin"
                  >
                    <UsersRound className="mr-3 h-4 w-4" />
                    User Management
                  </button>
                  <button
                    className="w-full text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors"
                    data-testid="mobile-nav-analytics"
                  >
                    <BarChart className="mr-3 h-4 w-4" />
                    Usage Analytics
                  </button>
                </div>
              </div>
            )}
          </nav>

          {/* Bottom actions */}
          <div className="p-4 border-t border-sidebar-border">
            <Button
              variant="outline"
              className="w-full"
              onClick={handleLogout}
              data-testid="mobile-button-logout"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
