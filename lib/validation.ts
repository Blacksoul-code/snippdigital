import { z } from "zod";

// One schema, used by the browser (instant feedback) and the API route (the real check).
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(200, "Email is too long"),
  company: z.string().trim().max(120, "Company name is too long").optional(),
  service: z.string().trim().min(1, "Choose a service").max(100),
  budget: z.string().trim().min(1, "Choose a budget range").max(60),
  details: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(3000, "Please keep it under 3,000 characters"),
  website: z.string().optional(), // honeypot: real people never fill this
});

export type ContactInput = z.infer<typeof contactSchema>;
