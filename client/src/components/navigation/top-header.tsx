import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { SearchBar } from "@/components/search/search-bar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Menu, Bell, Moon, Sun, ChevronDown, Crown } from "lucide-react";

interface TopHeaderProps {
  onToggleMobileMenu?: () => void;
  onToggleChat?: () => void;
}

export function TopHeader({ onToggleMobileMenu, onToggleChat }: TopHeaderProps) {
  const { user } = useAuth();
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    if (!firstName && !lastName) return "U";
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  };

  return (
    <header className="bg-card border-b border-border px-4 py-3 sm:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          {/* Mobile menu button */}
          {onToggleMobileMenu && (
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden mr-2"
              onClick={onToggleMobileMenu}
              data-testid="button-mobile-menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          
          {/* Search bar */}
          <div className="ml-4 flex-1 max-w-lg">
            <SearchBar />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="sm"
            className="relative"
            data-testid="button-notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full"></span>
          </Button>

          {/* Theme toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {isDarkMode ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          {/* Chat toggle */}
          {onToggleChat && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleChat}
              className="hidden lg:flex"
              data-testid="button-chat-toggle"
            >
              <span className="mr-2">AI Chat</span>
              <span className="h-2 w-2 bg-accent rounded-full"></span>
            </Button>
          )}

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center space-x-2"
                data-testid="button-user-menu"
              >
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-xs font-medium text-primary-foreground">
                    {getInitials(user?.firstName, user?.lastName)}
                  </span>
                </div>
                {user?.isAdmin && (
                  <Badge variant="secondary" className="hidden sm:flex">
                    <Crown className="h-3 w-3 mr-1" />
                    Admin
                  </Badge>
                )}
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem onClick={() => window.location.href = "/bookmarks"}>
                My Bookmarks
              </DropdownMenuItem>
              {user?.isAdmin && (
                <DropdownMenuItem onClick={() => window.location.href = "/admin"}>
                  Admin Dashboard
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={async () => {
                try {
                  await fetch("/api/logout", { method: "POST" });
                  window.location.reload();
                } catch (error) {
                  console.error("Logout error:", error);
                  window.location.href = "/";
                }
              }}>
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
