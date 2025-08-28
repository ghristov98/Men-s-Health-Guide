import { Button } from "@/components/ui/button";
import { Bookmark, BookmarkCheck } from "lucide-react";

interface BookmarkButtonProps {
  isBookmarked?: boolean;
  onBookmark?: () => void;
  isPending?: boolean;
}

export function BookmarkButton({ 
  isBookmarked = false, 
  onBookmark, 
  isPending = false 
}: BookmarkButtonProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onBookmark}
      disabled={isPending}
      data-testid="button-bookmark"
    >
      {isBookmarked ? (
        <>
          <BookmarkCheck className="mr-2 h-4 w-4" />
          Bookmarked
        </>
      ) : (
        <>
          <Bookmark className="mr-2 h-4 w-4" />
          Bookmark
        </>
      )}
    </Button>
  );
}
