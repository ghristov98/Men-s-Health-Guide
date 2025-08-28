import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "@/components/bookmarks/bookmark-button";
import { Clock, Calendar, UserRound, Share, Printer } from "lucide-react";

interface ContentHeaderProps {
  title: string;
  subtitle: string;
  readTime: string;
  lastUpdated: string;
  category: string;
  isBookmarked?: boolean;
  onBookmark?: () => void;
  isBookmarkPending?: boolean;
}

export function ContentHeader({
  title,
  subtitle,
  readTime,
  lastUpdated,
  category,
  isBookmarked = false,
  onBookmark,
  isBookmarkPending = false,
}: ContentHeaderProps) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: subtitle,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mb-8">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground mb-4">
            {subtitle}
          </p>
          
          {/* Content metadata */}
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center">
              <Clock className="mr-1 h-4 w-4" />
              <span>{readTime}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="mr-1 h-4 w-4" />
              <span>Updated {lastUpdated}</span>
            </div>
            <div className="flex items-center">
              <UserRound className="mr-1 h-4 w-4" />
              <span>Medical Professional</span>
            </div>
          </div>

          <Badge variant="secondary" className="mb-4">
            {category}
          </Badge>
        </div>
        
        {/* Content actions */}
        <div className="flex items-center space-x-2 ml-6">
          <BookmarkButton
            isBookmarked={isBookmarked}
            onBookmark={onBookmark}
            isPending={isBookmarkPending}
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleShare}
            data-testid="button-share-content"
          >
            <Share className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrint}
            data-testid="button-print-content"
          >
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>
        </div>
      </div>
    </div>
  );
}
