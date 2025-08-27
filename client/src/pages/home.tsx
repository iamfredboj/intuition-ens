import { Navigation } from "@/components/navigation";
import { DomainSearch } from "@/components/domain-search";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Zap, Users, DollarSign, Code, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">Decentralized Identity</span><br/>
              <span className="text-foreground">for Web3</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Transform your complex blockchain addresses into human-readable names. Own your identity across the decentralized web.
            </p>
            
            <DomainSearch />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">250K+</div>
              <div className="text-muted-foreground">Domains Registered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">45K+</div>
              <div className="text-muted-foreground">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">12M+ TRUST</div>
              <div className="text-muted-foreground">Total Volume</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-foreground mb-2">99.9%</div>
              <div className="text-muted-foreground">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Register your domain with competitive rates and no hidden fees
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 5+ Characters */}
            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-semibold mb-2">5+ Characters</h3>
                <div className="text-4xl font-bold text-primary mb-1">5 TRUST</div>
                <div className="text-muted-foreground mb-6">per year</div>
                <ul className="space-y-3 text-left text-sm text-muted-foreground mb-8">
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Standard resolution
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Unlimited subdomains
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Text records
                  </li>
                </ul>
                <Button className="w-full" data-testid="pricing-5-char">
                  Register Now
                </Button>
              </CardContent>
            </Card>

            {/* 4 Characters */}
            <Card className="border-2 border-primary relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">Popular</span>
              </div>
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-semibold mb-2">4 Characters</h3>
                <div className="text-4xl font-bold text-primary mb-1">160 TRUST</div>
                <div className="text-muted-foreground mb-6">per year</div>
                <ul className="space-y-3 text-left text-sm text-muted-foreground mb-8">
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Premium resolution
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Enhanced subdomain control
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Priority support
                  </li>
                </ul>
                <Button className="w-full" data-testid="pricing-4-char">
                  Register Now
                </Button>
              </CardContent>
            </Card>

            {/* 3 Characters */}
            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-semibold mb-2">3 Characters</h3>
                <div className="text-4xl font-bold text-primary mb-1">640 TRUST</div>
                <div className="text-muted-foreground mb-6">per year</div>
                <ul className="space-y-3 text-left text-sm text-muted-foreground mb-8">
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Ultra-premium resolution
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    Exclusive features
                  </li>
                  <li className="flex items-center">
                    <div className="w-4 h-4 text-accent mr-3">✓</div>
                    VIP support
                  </li>
                </ul>
                <Button className="w-full" data-testid="pricing-3-char">
                  Register Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Intuition Identity?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built on proven blockchain technology with enterprise-grade security
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Secure & Decentralized</h3>
                <p className="text-muted-foreground">
                  Your identity is secured by blockchain technology, ensuring no single point of failure and complete ownership.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
                <p className="text-muted-foreground">
                  Instant resolution and updates powered by optimized smart contracts and efficient infrastructure.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Easy Integration</h3>
                <p className="text-muted-foreground">
                  Simple APIs and SDKs make it easy to integrate with existing applications and wallets.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Community Driven</h3>
                <p className="text-muted-foreground">
                  Governed by the community with transparent decision-making and open-source development.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Affordable</h3>
                <p className="text-muted-foreground">
                  Competitive pricing with transparent fees and no hidden costs for domain registration and renewal using TRUST tokens.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Developer Friendly</h3>
                <p className="text-muted-foreground">
                  Comprehensive documentation, SDKs, and tools to build amazing applications on top of our platform.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent"></div>
                <span className="text-xl font-bold gradient-text">Intuition Identity</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The future of decentralized identity. Own your name, control your digital presence.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Search Domains</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Register</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Manage</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Developers</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Smart Contracts</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">GitHub</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Intuition Identity. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Status</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
