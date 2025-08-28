import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { SearchResults } from "./search-results";
import { Search } from "lucide-react";

interface SearchResult {
  id: string;
  title: string;
  section: string;
  content: string;
  relevance: number;
}

interface SearchResponse {
  results: SearchResult[];
  query: string;
}

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { data: searchResults, isLoading } = useQuery<SearchResponse>({
    queryKey: ["/api/search", { q: debouncedQuery }],
    enabled: debouncedQuery.length > 2,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.length > 0);
  };

  const handleResultClick = (result: SearchResult) => {
    const [sectionId] = result.id.split('-');
    setIsOpen(false);
    setQuery("");
    window.location.href = sectionId === "overview" ? "/" : `/guide/${sectionId}`;
  };

  const handleAskAI = () => {
    // This would trigger the AI chat with the search query
    setIsOpen(false);
    console.log("Ask AI:", query);
  };

  return (
    <div ref={searchRef} className="relative w-full">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-muted-foreground" />
        </div>
        <Input
          type="text"
          placeholder="Search medical content..."
          value={query}
          onChange={handleInputChange}
          onFocus={() => query.length > 0 && setIsOpen(true)}
          className="pl-10"
          data-testid="input-search"
        />
      </div>

      {isOpen && (
        <SearchResults
          results={searchResults?.results || []}
          query={query}
          isLoading={isLoading}
          onResultClick={handleResultClick}
          onAskAI={handleAskAI}
        />
      )}
    </div>
  );
}
