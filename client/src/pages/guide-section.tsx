import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useParams } from "wouter";
import { Sidebar } from "@/components/navigation/sidebar";
import { TopHeader } from "@/components/navigation/top-header";
import { MobileNav } from "@/components/navigation/mobile-nav";
import { GuideContent } from "@/components/guide/guide-content";
import { ChatInterface } from "@/components/chat/chat-interface";
import { useState } from "react";

export default function GuideSection() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();
  const { section } = useParams<{ section: string }>();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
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
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Desktop Sidebar */}
      <Sidebar className="hidden md:flex" currentSection={section} />
      
      {/* Mobile Menu */}
      <MobileNav 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentSection={section}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopHeader 
          onToggleMobileMenu={() => setIsMobileMenuOpen(true)}
          onToggleChat={() => setIsChatOpen(!isChatOpen)}
        />
        
        <main className="flex-1 overflow-y-auto bg-background">
          <GuideContent sectionId={section || "overview"} />
        </main>
      </div>

      {/* Chat Interface */}
      <ChatInterface 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-2">
        <div className="flex items-center justify-around">
          <button 
            onClick={() => window.location.href = "/"}
            className="flex flex-col items-center p-2 text-muted-foreground"
            data-testid="button-mobile-home"
          >
            <i className="fas fa-home text-lg mb-1"></i>
            <span className="text-xs">Home</span>
          </button>
          <button 
            className="flex flex-col items-center p-2 text-muted-foreground"
            data-testid="button-mobile-search"
          >
            <i className="fas fa-search text-lg mb-1"></i>
            <span className="text-xs">Search</span>
          </button>
          <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="flex flex-col items-center p-2 text-muted-foreground relative"
            data-testid="button-mobile-chat"
          >
            <i className="fas fa-robot text-lg mb-1"></i>
            <span className="text-xs">AI Chat</span>
            <div className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full"></div>
          </button>
          <button 
            onClick={() => window.location.href = "/bookmarks"}
            className="flex flex-col items-center p-2 text-muted-foreground"
            data-testid="button-mobile-bookmarks"
          >
            <i className="fas fa-bookmark text-lg mb-1"></i>
            <span className="text-xs">Saved</span>
          </button>
          <button 
            className="flex flex-col items-center p-2 text-muted-foreground"
            data-testid="button-mobile-profile"
          >
            <i className="fas fa-user text-lg mb-1"></i>
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
