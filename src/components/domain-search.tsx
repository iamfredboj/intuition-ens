import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { RegistrationModal } from "@/components/registration-modal";

interface SearchResult {
  name: string;
  available: boolean;
  price: number;
  priceTrust: string;
}

export function DomainSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);

  const { data: searchResult, isLoading } = useQuery({
    queryKey: ["/api/domains/search", searchQuery],
    enabled: searchQuery.length > 0,
    staleTime: 5000,
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query.toLowerCase().replace(/[^a-z0-9]/g, ''));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="glass-card rounded-2xl p-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder="Search for a domain name"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring font-medium pr-24"
              data-testid="domain-search-input"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground font-mono text-sm">
              .intuition
            </div>
          </div>
          <Button 
            className="px-8 py-3 rounded-lg font-medium"
            disabled={!searchQuery}
            data-testid="search-button"
          >
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>

        {isLoading && searchQuery && (
          <div className="mt-6 text-center py-8 text-muted-foreground">
            <div className="loading-dots">Searching</div>
          </div>
        )}

        {searchResult && searchQuery && !isLoading && (
          <div className="mt-6">
            <div className="flex items-center justify-between p-4 bg-card border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${searchResult.available ? 'bg-accent' : 'bg-destructive'}`}></div>
                <span className="font-mono text-foreground" data-testid="search-result-name">
                  {searchResult.name}
                </span>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  searchResult.available 
                    ? 'bg-accent/20 text-accent' 
                    : 'bg-destructive/20 text-destructive'
                }`}>
                  {searchResult.available ? 'Available' : 'Taken'}
                </span>
              </div>
              {searchResult.available && (
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-muted-foreground">{searchResult.priceTrust}/year</span>
                  <Button
                    size="sm"
                    onClick={() => setSelectedDomain(searchResult.name)}
                    data-testid="register-button"
                  >
                    Register
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {selectedDomain && (
        <RegistrationModal
          domainName={selectedDomain}
          onClose={() => setSelectedDomain(null)}
        />
      )}
    </div>
  );
}
