import { z } from "zod";

export const updateSiteSettingsSchema = z.object({
  body: z.object({
    logo: z.string().url().optional().or(z.literal("")),
    footerText: z.string().max(255).optional(),
    socialLinks: z.record(z.string(), z.string().url()).optional(),
  }),
});
