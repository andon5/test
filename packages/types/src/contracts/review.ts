import { z } from "zod";

export const createReviewSchema = z.object({
  bookingId: z.string().uuid(),
  comment: z.string().max(1500).optional(),
  rating: z.number().int().min(1).max(5)
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;

export type ReviewSummary = {
  id: string;
  authorId: string;
  comment?: string;
  createdAt: string;
  rating: number;
};

