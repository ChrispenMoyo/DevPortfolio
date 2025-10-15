import z from "zod";

/**
 * Contact form validation schema
 */
export const ContactMessageSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters").optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactMessageType = z.infer<typeof ContactMessageSchema>;

/**
 * Project data type
 */
export const ProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string(),
  techStack: z.array(z.string()),
  githubUrl: z.string(),
  liveUrl: z.string().optional(),
});

export type ProjectType = z.infer<typeof ProjectSchema>;

/**
 * Experience/Education data type
 */
export const ExperienceSchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  period: z.string(),
  description: z.string(),
  type: z.enum(['work', 'education']),
});

export type ExperienceType = z.infer<typeof ExperienceSchema>;
