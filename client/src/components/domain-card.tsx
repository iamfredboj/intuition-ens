import { Copy, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { Domain } from "@shared/schema";

interface DomainCardProps {
  domain: Domain;
  onUpdate?: (updates: Partial<Domain>) => void;
}

export function DomainCard({ domain, onUpdate }: DomainCardProps) {
  const { toast } = useToast();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Address copied successfully",
    });
  };

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const formatExpiry = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Card className="border border-border" data-testid={`domain-card-${domain.name}`}>
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-primary-foreground">
                {getInitials(domain.name)}
              </span>
            </div>
            <div>
              <div className="font-mono text-lg font-semibold" data-testid="domain-name">
                {domain.name}
              </div>
              <div className="text-sm text-muted-foreground">
                Expires: <span data-testid="domain-expiry">{formatExpiry(domain.expiresAt)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button 
              variant="secondary" 
              size="sm"
              data-testid="manage-domain"
            >
              Manage
            </Button>
            <Button 
              size="sm"
              data-testid="renew-domain"
            >
              Renew
            </Button>
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor={`eth-address-${domain.id}`} className="text-sm font-medium text-muted-foreground mb-2">
              Ethereum Address
            </Label>
            <div className="flex items-center space-x-2">
              <Input
                id={`eth-address-${domain.id}`}
                type="text"
                value={domain.resolverAddress || ''}
                onChange={(e) => onUpdate?.({ resolverAddress: e.target.value })}
                className="flex-1 font-mono text-sm"
                data-testid="eth-address-input"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(domain.resolverAddress || '')}
                data-testid="copy-address"
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div>
            <Label htmlFor={`avatar-${domain.id}`} className="text-sm font-medium text-muted-foreground mb-2">
              Avatar URL
            </Label>
            <Input
              id={`avatar-${domain.id}`}
              type="url"
              placeholder="https://example.com/avatar.jpg"
              value={domain.avatar || ''}
              onChange={(e) => onUpdate?.({ avatar: e.target.value })}
              className="text-sm"
              data-testid="avatar-input"
            />
          </div>
          {domain.website && (
            <div>
              <Label htmlFor={`website-${domain.id}`} className="text-sm font-medium text-muted-foreground mb-2">
                Website
              </Label>
              <div className="flex items-center space-x-2">
                <Input
                  id={`website-${domain.id}`}
                  type="url"
                  value={domain.website}
                  onChange={(e) => onUpdate?.({ website: e.target.value })}
                  className="flex-1 text-sm"
                  data-testid="website-input"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.open(domain.website, '_blank')}
                  data-testid="open-website"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
