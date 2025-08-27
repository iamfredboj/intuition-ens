import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDomainSchema, insertRegistrationSchema, insertUserSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Domain search and availability
  app.get("/api/domains/search/:name", async (req, res) => {
    try {
      const { name } = req.params;
      const fullDomainName = `${name}.intuition`;
      
      const isAvailable = await storage.checkDomainAvailability(fullDomainName);
      const price = calculateDomainPrice(name);
      
      res.json({
        name: fullDomainName,
        available: isAvailable,
        price: price,
        priceTrust: `${price} TRUST`,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to search domain" });
    }
  });

  // Get all domains for browsing
  app.get("/api/domains", async (req, res) => {
    try {
      const domains = await storage.getAllDomains();
      res.json(domains);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch domains" });
    }
  });

  // Get domains by owner
  app.get("/api/domains/owner/:address", async (req, res) => {
    try {
      const { address } = req.params;
      const domains = await storage.getDomainsByOwner(address);
      res.json(domains);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user domains" });
    }
  });

  // Get specific domain details
  app.get("/api/domains/:name", async (req, res) => {
    try {
      const { name } = req.params;
      const domain = await storage.getDomain(name);
      
      if (!domain) {
        return res.status(404).json({ message: "Domain not found" });
      }
      
      res.json(domain);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch domain" });
    }
  });

  // Register a new domain
  app.post("/api/domains/register", async (req, res) => {
    try {
      const registrationData = insertRegistrationSchema.parse(req.body);
      
      // Check if domain is available
      const isAvailable = await storage.checkDomainAvailability(registrationData.domainName);
      if (!isAvailable) {
        return res.status(400).json({ message: "Domain is not available" });
      }

      // Create registration record
      const registration = await storage.createRegistration(registrationData);

      // Simulate blockchain transaction processing
      setTimeout(async () => {
        try {
          // Simulate successful transaction
          const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;
          await storage.updateRegistrationStatus(registration.id, "completed", mockTxHash);
          
          // Create the domain record
          const expirationDate = new Date();
          expirationDate.setFullYear(expirationDate.getFullYear() + registrationData.years);
          
          await storage.createDomain({
            name: registrationData.domainName,
            owner: registrationData.registrant,
            resolverAddress: registrationData.registrant,
            avatar: "",
            website: "",
            email: "",
            twitter: "",
            github: "",
            expiresAt: expirationDate,
            isActive: true,
          });
        } catch (error) {
          await storage.updateRegistrationStatus(registration.id, "failed");
        }
      }, 3000);

      res.json(registration);
    } catch (error) {
      res.status(400).json({ message: "Invalid registration data" });
    }
  });

  // Update domain records
  app.patch("/api/domains/:name", async (req, res) => {
    try {
      const { name } = req.params;
      const updates = req.body;
      
      const domain = await storage.getDomain(name);
      if (!domain) {
        return res.status(404).json({ message: "Domain not found" });
      }

      const updatedDomain = await storage.updateDomain(name, updates);
      res.json(updatedDomain);
    } catch (error) {
      res.status(500).json({ message: "Failed to update domain" });
    }
  });

  // Get user registrations
  app.get("/api/registrations/:address", async (req, res) => {
    try {
      const { address } = req.params;
      const registrations = await storage.getRegistrationsByUser(address);
      res.json(registrations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch registrations" });
    }
  });

  // Domain pricing calculation
  function calculateDomainPrice(name: string): number {
    const length = name.length;
    
    if (length >= 5) {
      return 5;
    } else if (length === 4) {
      return 160;
    } else if (length === 3) {
      return 640;
    } else {
      return 2560; // 1-2 characters
    }
  }

  const httpServer = createServer(app);
  return httpServer;
}
