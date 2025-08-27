import { type User, type InsertUser, type Domain, type InsertDomain, type Registration, type InsertRegistration } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByWalletAddress(walletAddress: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Domain operations
  getDomain(name: string): Promise<Domain | undefined>;
  getDomainsByOwner(owner: string): Promise<Domain[]>;
  getAllDomains(): Promise<Domain[]>;
  createDomain(domain: InsertDomain): Promise<Domain>;
  updateDomain(name: string, updates: Partial<InsertDomain>): Promise<Domain | undefined>;
  checkDomainAvailability(name: string): Promise<boolean>;

  // Registration operations
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getRegistrationsByUser(walletAddress: string): Promise<Registration[]>;
  updateRegistrationStatus(id: string, status: string, transactionHash?: string): Promise<Registration | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private domains: Map<string, Domain>;
  private registrations: Map<string, Registration>;

  constructor() {
    this.users = new Map();
    this.domains = new Map();
    this.registrations = new Map();
    
    // Initialize with some sample domains for demonstration
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleDomain1: Domain = {
      id: randomUUID(),
      name: "alice.intuition",
      owner: "0x742d35Cc6634C0532925a3b8D5c4A8",
      resolverAddress: "0x742d35Cc6634C0532925a3b8D5c4A8",
      avatar: "",
      website: "",
      email: "",
      twitter: "",
      github: "",
      expiresAt: new Date("2025-03-15"),
      isActive: true,
      createdAt: new Date("2024-03-15"),
    };

    const sampleDomain2: Domain = {
      id: randomUUID(),
      name: "defi.intuition", 
      owner: "0x8ba1f109551bD432803012645Hac136",
      resolverAddress: "0x8ba1f109551bD432803012645Hac136",
      avatar: "",
      website: "https://my-defi-project.com",
      email: "",
      twitter: "",
      github: "",
      expiresAt: new Date("2025-12-08"),
      isActive: true,
      createdAt: new Date("2024-01-08"),
    };

    this.domains.set(sampleDomain1.name, sampleDomain1);
    this.domains.set(sampleDomain2.name, sampleDomain2);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByWalletAddress(walletAddress: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.walletAddress === walletAddress,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getDomain(name: string): Promise<Domain | undefined> {
    return this.domains.get(name);
  }

  async getDomainsByOwner(owner: string): Promise<Domain[]> {
    return Array.from(this.domains.values()).filter(
      (domain) => domain.owner === owner,
    );
  }

  async getAllDomains(): Promise<Domain[]> {
    return Array.from(this.domains.values());
  }

  async createDomain(insertDomain: InsertDomain): Promise<Domain> {
    const id = randomUUID();
    const domain: Domain = { 
      ...insertDomain, 
      id,
      createdAt: new Date(),
    };
    this.domains.set(domain.name, domain);
    return domain;
  }

  async updateDomain(name: string, updates: Partial<InsertDomain>): Promise<Domain | undefined> {
    const domain = this.domains.get(name);
    if (!domain) return undefined;

    const updatedDomain = { ...domain, ...updates };
    this.domains.set(name, updatedDomain);
    return updatedDomain;
  }

  async checkDomainAvailability(name: string): Promise<boolean> {
    const domain = this.domains.get(name);
    return !domain || !domain.isActive || domain.expiresAt < new Date();
  }

  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = { 
      ...insertRegistration, 
      id,
      createdAt: new Date(),
    };
    this.registrations.set(id, registration);
    return registration;
  }

  async getRegistrationsByUser(walletAddress: string): Promise<Registration[]> {
    return Array.from(this.registrations.values()).filter(
      (registration) => registration.registrant === walletAddress,
    );
  }

  async updateRegistrationStatus(id: string, status: string, transactionHash?: string): Promise<Registration | undefined> {
    const registration = this.registrations.get(id);
    if (!registration) return undefined;

    const updatedRegistration = { 
      ...registration, 
      status,
      ...(transactionHash && { transactionHash })
    };
    this.registrations.set(id, updatedRegistration);
    return updatedRegistration;
  }
}

export const storage = new MemStorage();
