import { z } from "zod";

export const travelSearchSchema = z.object({
  vertical: z.enum(["stays", "flights", "experiences"]),
  destination: z.string().trim().min(2).max(120),
  startDate: z.iso.date().optional(),
  endDate: z.iso.date().optional(),
  guests: z.number().int().min(1).max(20).default(2),
});
