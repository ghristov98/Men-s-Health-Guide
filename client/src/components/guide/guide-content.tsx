import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { ContentHeader } from "./content-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  AlertTriangle, 
  Heart, 
  Pill, 
  Brain, 
  Dna, 
  ClipboardCheck, 
  Swords, 
  Bot 
} from "lucide-react";

interface GuideContentProps {
  sectionId: string;
}

interface GuideSection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  readTime: string;
  lastUpdated: string;
  category: string;
  content: any;
}

const iconMap = {
  heart: Heart,
  pills: Pill,
  brain: Brain,
  dna: Dna,
};

export function GuideContent({ sectionId }: GuideContentProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: section, isLoading, error } = useQuery<GuideSection>({
    queryKey: ["/api/guide/content", "section", sectionId],
    queryFn: async () => {
      const response = await fetch(`/api/guide/content?section=${sectionId}`, {
        credentials: "include"
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }
      return response.json();
    },
  });

  const { data: bookmarkStatus } = useQuery<{ isBookmarked: boolean }>({
    queryKey: ["/api/bookmarks/check", sectionId],
    queryFn: async () => {
      const response = await fetch(`/api/bookmarks/check/${sectionId}`, {
        credentials: "include"
      });
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }
      return response.json();
    },
  });

  const addBookmarkMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/bookmarks", {
        contentId: sectionId,
        contentType: "section",
        title: section?.title || "Guide Section",
        description: section?.description,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookmarks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/bookmarks/check", sectionId] });
      toast({
        title: "Bookmarked",
        description: "Section has been added to your bookmarks.",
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
        description: "Failed to bookmark section. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-32 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !section) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Failed to load guide content. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const isBookmarked = bookmarkStatus?.isBookmarked;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb navigation */}
      <nav className="flex mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm">
          <li>
            <a href="/" className="text-muted-foreground hover:text-foreground">
              Guide
            </a>
          </li>
          <span className="text-muted-foreground">/</span>
          <li>
            <span className="text-foreground font-medium">{section.title}</span>
          </li>
        </ol>
      </nav>

      {/* Content header */}
      <ContentHeader
        title={section.title}
        subtitle={section.subtitle}
        readTime={section.readTime}
        lastUpdated={section.lastUpdated}
        category={section.category}
        isBookmarked={isBookmarked}
        onBookmark={() => addBookmarkMutation.mutate()}
        isBookmarkPending={addBookmarkMutation.isPending}
      />

      {/* Medical disclaimer */}
      <Alert className="mb-8 border-accent/20 bg-accent/5">
        <AlertTriangle className="h-4 w-4 text-accent" />
        <AlertDescription className="text-accent">
          <strong>Medical Disclaimer:</strong> This content is for educational purposes only and should not replace professional medical advice. 
          Always consult with a qualified healthcare provider for personalized treatment recommendations.
        </AlertDescription>
      </Alert>

      {/* Article content */}
      <article className="prose prose-lg max-w-none">
        <div className="space-y-8">
          {/* Overview Section */}
          {sectionId === "overview" && section.content && (
            <>
              {/* Introduction */}
              {section.content.introduction && (
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">
                    {section.content.introduction.title}
                  </h2>
                  <div className="text-muted-foreground leading-relaxed space-y-4">
                    {section.content.introduction.content.split('\n\n').map((paragraph: string, index: number) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              )}

              {/* Clinical Statistics */}
              {section.content.statistics && (
                <Card className="border">
                  <CardHeader>
                    <CardTitle className="text-xl">{section.content.statistics.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {section.content.statistics.stats.map((stat: any, index: number) => (
                        <div key={index} className="text-center">
                          <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                          <div className="text-sm text-muted-foreground">{stat.description}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Contributing Factors */}
              {section.content.factors && (
                <section>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">
                    {section.content.factors.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {section.content.factors.categories.map((category: any, index: number) => {
                      const IconComponent = iconMap[category.icon as keyof typeof iconMap] || Heart;
                      return (
                        <Card key={index} className="border">
                          <CardContent className="p-6">
                            <div className="flex items-center mb-4">
                              <IconComponent className="h-5 w-5 text-primary mr-3" />
                              <h3 className="text-lg font-semibold text-card-foreground">
                                {category.title}
                              </h3>
                            </div>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                              {category.items.map((item: string, itemIndex: number) => (
                                <li key={itemIndex}>• {item}</li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}

          {/* Other Sections Content */}
          {sectionId !== "overview" && section.content && (
            <div className="space-y-8">
              {Object.entries(section.content).map(([key, value]: [string, any]) => (
                <section key={key}>
                  <h2 className="text-2xl font-semibold text-foreground mb-4">
                    {value.title}
                  </h2>
                  
                  {/* Text content */}
                  {value.content && typeof value.content === 'string' && (
                    <div className="text-muted-foreground leading-relaxed space-y-4">
                      {value.content.split('\n\n').map((paragraph: string, index: number) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {/* Strategies/Recommendations/Medications lists */}
                  {(value.strategies || value.recommendations || value.medications || value.options || value.types || value.procedures || value.components || value.considerations || value.modifications) && (
                    <ul className="space-y-2 text-muted-foreground mt-4">
                      {(value.strategies || value.recommendations || value.medications || value.options || value.types || value.procedures || value.components || value.considerations || value.modifications).map((item: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Subsections */}
                  {value.subsections && (
                    <div className="space-y-6 mt-6">
                      {value.subsections.map((subsection: any, index: number) => (
                        <div key={index} className="border-l-4 border-primary/20 pl-6">
                          <h3 className="text-xl font-semibold text-foreground mb-3">
                            {subsection.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed mb-4">
                            {subsection.content}
                          </p>
                          {subsection.keyPoints && (
                            <ul className="space-y-2 text-sm text-muted-foreground">
                              {subsection.keyPoints.map((point: string, pointIndex: number) => (
                                <li key={pointIndex} className="flex items-start">
                                  <span className="text-accent mr-2">•</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

          {/* Quick action buttons */}
          <div className="flex flex-wrap gap-3 pt-6 border-t border-border">
            <Button asChild data-testid="button-assessment-tools">
              <a href="/guide/strategies">
                <ClipboardCheck className="mr-2 h-4 w-4" />
                Assessment Tools
              </a>
            </Button>
            <Button variant="outline" asChild data-testid="button-management-strategies">
              <a href="/guide/strategies">
                <Swords className="mr-2 h-4 w-4" />
                Management Strategies
              </a>
            </Button>
            <Button variant="outline" data-testid="button-ask-ai">
              <Bot className="mr-2 h-4 w-4" />
              Ask AI Assistant
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
