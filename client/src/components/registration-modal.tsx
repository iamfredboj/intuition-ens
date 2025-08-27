import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useWallet } from "@/hooks/use-wallet";
import { useToast } from "@/hooks/use-toast";
import { calculateDomainPrice } from "@/lib/domain-utils";

interface RegistrationModalProps {
  domainName: string;
  onClose: () => void;
}

export function RegistrationModal({ domainName, onClose }: RegistrationModalProps) {
  const [registrationStep, setRegistrationStep] = useState<'initial' | 'processing' | 'complete'>('initial');
  const { address, isConnected } = useWallet();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const domainPrice = calculateDomainPrice(domainName.split('.')[0]);

  const registrationMutation = useMutation({
    mutationFn: async () => {
      if (!isConnected || !address) {
        throw new Error("Wallet not connected");
      }

      return apiRequest("POST", "/api/domains/register", {
        domainName,
        registrant: address,
        years: 1,
        price: domainPrice.toString(),
        status: "pending",
      });
    },
    onSuccess: () => {
      setRegistrationStep('processing');
      // Simulate transaction processing
      setTimeout(() => {
        setRegistrationStep('complete');
        queryClient.invalidateQueries({ queryKey: ["/api/domains/owner", address] });
        toast({
          title: "Registration Complete!",
          description: `${domainName} has been successfully registered.`,
        });
        setTimeout(() => {
          onClose();
        }, 2000);
      }, 3000);
    },
    onError: (error) => {
      toast({
        title: "Registration Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleRegister = () => {
    if (!isConnected) {
      toast({
        title: "Wallet Required",
        description: "Please connect your wallet to register a domain.",
        variant: "destructive",
      });
      return;
    }
    registrationMutation.mutate();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="registration-modal">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold mb-2">
            Register Domain
          </DialogTitle>
          <p className="text-center text-muted-foreground">
            Complete your domain registration
          </p>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-lg" data-testid="modal-domain-name">
                {domainName}
              </span>
              <span className="text-sm text-muted-foreground">1 year</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Registration fee</span>
              <span className="font-semibold">{domainPrice} TRUST</span>
            </div>
            <div className="flex justify-between items-center border-t border-border pt-2 mt-2">
              <span className="font-medium">Total</span>
              <span className="font-bold text-lg">{domainPrice} TRUST</span>
            </div>
          </div>

          <div className="space-y-4">
            {registrationStep === 'initial' && (
              <>
                <Button
                  className="w-full py-3 rounded-lg font-medium"
                  onClick={handleRegister}
                  disabled={registrationMutation.isPending || !isConnected}
                  data-testid="begin-registration"
                >
                  Begin Registration
                </Button>
                <div className="text-center space-y-2">
                  <div className="text-sm text-muted-foreground">Step 1 of 2: Request registration</div>
                  <div className="text-xs text-muted-foreground">You'll need to confirm this in your wallet</div>
                </div>
              </>
            )}

            {registrationStep === 'processing' && (
              <>
                <Button
                  className="w-full py-3 rounded-lg font-medium"
                  disabled
                  data-testid="processing-registration"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <span>Processing Registration...</span>
                    <div className="pulse-ring w-2 h-2 bg-current rounded-full"></div>
                  </div>
                </Button>
                <div className="text-center space-y-2">
                  <div className="text-sm text-muted-foreground">Step 2 of 2: Completing registration</div>
                  <div className="text-xs text-muted-foreground">This may take a few moments</div>
                </div>
              </>
            )}

            {registrationStep === 'complete' && (
              <>
                <Button
                  className="w-full py-3 rounded-lg font-medium bg-accent hover:bg-accent/90"
                  disabled
                  data-testid="registration-complete"
                >
                  <span className="text-accent-foreground">✓ Registration Complete!</span>
                </Button>
                <div className="text-center space-y-2">
                  <div className="text-sm text-muted-foreground">Your domain is now active</div>
                </div>
              </>
            )}
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4"
          onClick={onClose}
          data-testid="close-modal"
        >
          <X className="w-5 h-5" />
        </Button>
      </DialogContent>
    </Dialog>
  );
}
