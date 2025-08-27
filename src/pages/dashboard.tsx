import { Navigation } from "@/components/navigation";
import { DomainCard } from "@/components/domain-card";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useWallet } from "@/hooks/use-wallet";
import { apiRequest } from "@/lib/queryClient";
import type { Domain } from "@shared/schema";

export default function Dashboard() {
  const { address, isConnected } = useWallet();
  const queryClient = useQueryClient();

  const { data: domains, isLoading } = useQuery({
    queryKey: ["/api/domains/owner", address],
    enabled: isConnected && !!address,
  });

  const updateDomainMutation = useMutation({
    mutationFn: async ({ name, updates }: { name: string; updates: Partial<Domain> }) => {
      return apiRequest("PATCH", `/api/domains/${name}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/domains/owner", address] });
    },
  });

  const handleDomainUpdate = (domainName: string, updates: Partial<Domain>) => {
    updateDomainMutation.mutate({ name: domainName, updates });
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-md mx-auto text-center">
            <h1 className="text-2xl font-bold mb-4">Connect Your Wallet</h1>
            <p className="text-muted-foreground mb-8">
              Please connect your wallet to view and manage your domains.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">My Domains</h1>
            <p className="text-xl text-muted-foreground">
              Manage your registered domains and configure settings
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Dashboard Tabs */}
            <div className="flex space-x-8 border-b border-border mb-8">
              <button 
                className="pb-4 border-b-2 border-primary text-primary font-medium"
                data-testid="tab-my-names"
              >
                My Names
              </button>
              <button 
                className="pb-4 border-b-2 border-transparent text-muted-foreground hover:text-foreground transition-colors"
                data-testid="tab-subdomains"
              >
                Subdomains
              </button>
              <button 
                className="pb-4 border-b-2 border-transparent text-muted-foreground hover:text-foreground transition-colors"
                data-testid="tab-favourites"
              >
                Favourites
              </button>
            </div>

            {/* Domain List */}
            {isLoading ? (
              <div className="text-center py-12">
                <div className="text-muted-foreground">Loading your domains...</div>
              </div>
            ) : domains && domains.length > 0 ? (
              <div className="space-y-4">
                {domains.map((domain: Domain) => (
                  <DomainCard
                    key={domain.id}
                    domain={domain}
                    onUpdate={(updates) => handleDomainUpdate(domain.name, updates)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="max-w-md mx-auto">
                  <h3 className="text-lg font-semibold mb-2">No domains found</h3>
                  <p className="text-muted-foreground mb-6">
                    You don't have any registered domains yet. Start by searching for your first domain.
                  </p>
                  <Button asChild data-testid="register-first-domain">
                    <a href="/">Register Your First Domain</a>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
