import type { Money } from "./api";

export type PortfolioItem = {
  id: string;
  afterUrl: string;
  beforeUrl?: string;
  description?: string;
  title?: string;
};

export type DetailerService = {
  id: string;
  durationMinutes: number;
  name: string;
  price: Money;
};

export type DetailerProfileSummary = {
  id: string;
  city: string;
  displayName: string;
  portfolioPreview: PortfolioItem[];
  ratingAvg: number;
  ratingCount: number;
  services: DetailerService[];
};

