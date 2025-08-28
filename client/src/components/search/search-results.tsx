import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bot, FileText } from "lucide-react";

interface SearchResult {
  id: string;
  title: string;
  section: string;
  content: string;
  relevance: number;
}

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
  isLoading: boolean;
  onResultClick: (result: SearchResult) => void;
  onAskAI: () => void;
}

export function SearchResults({ 
  results, 
  query, 
  isLoading, 
  onResultClick, 
  onAskAI 
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <Card className="absolute top-full left-0 right-0 mt-1 z-50 shadow-lg">
        <CardContent className="p-4">
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-1/2 mb-1"></div>
                <div className="h-3 bg-muted rounded w-full"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (query.length <= 2) {
    return null;
  }

  return (
    <Card className="absolute top-full left-0 right-0 mt-1 z-50 shadow-lg max-h-96 overflow-y-auto">
      <CardContent className="p-0">
        {results.length > 0 ? (
          <>
            {results.map((result) => (
              <div
                key={result.id}
                onClick={() => onResultClick(result)}
                className="p-3 hover:bg-muted cursor-pointer border-b border-border last:border-b-0 transition-colors"
                data-testid={`search-result-${result.id}`}
              >
                <div className="flex items-start space-x-3">
                  <FileText className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-popover-foreground truncate">
                      {result.title}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Found in: {result.section}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {result.content}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground flex-shrink-0">
                    {Math.round(result.relevance * 100)}% match
                  </div>
                </div>
              </div>
            ))}
            <div className="p-3 text-center border-t border-border bg-muted/30">
              <Button
                variant="ghost"
                size="sm"
                onClick={onAskAI}
                className="text-primary hover:text-primary/80"
                data-testid="button-ask-ai"
              >
                <Bot className="h-4 w-4 mr-1" />
                Ask AI Assistant about "{query}"
              </Button>
            </div>
          </>
        ) : (
          <div className="p-6 text-center">
            <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground mb-3">
              No results found for "{query}"
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={onAskAI}
              data-testid="button-ask-ai-no-results"
            >
              <Bot className="h-4 w-4 mr-1" />
              Ask AI Assistant
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
