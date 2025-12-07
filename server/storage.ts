import { type User, type InsertUser, type AppointmentRequest, type InsertAppointmentRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createAppointmentRequest(request: InsertAppointmentRequest): Promise<AppointmentRequest>;
  getAppointmentRequests(): Promise<AppointmentRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private appointmentRequests: Map<string, AppointmentRequest>;

  constructor() {
    this.users = new Map();
    this.appointmentRequests = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createAppointmentRequest(insertRequest: InsertAppointmentRequest): Promise<AppointmentRequest> {
    const id = randomUUID();
    const request: AppointmentRequest = { 
      id,
      name: insertRequest.name,
      email: insertRequest.email,
      phone: insertRequest.phone,
      preferredDate: insertRequest.preferredDate,
      message: insertRequest.message ?? null,
      createdAt: new Date()
    };
    this.appointmentRequests.set(id, request);
    return request;
  }

  async getAppointmentRequests(): Promise<AppointmentRequest[]> {
    return Array.from(this.appointmentRequests.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }
}

export const storage = new MemStorage();
