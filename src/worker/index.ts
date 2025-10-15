import { Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { ContactMessageSchema } from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for frontend requests
app.use('/api/*', cors());

// Contact form submission endpoint
app.post('/api/contact', zValidator('json', ContactMessageSchema), async (c) => {
  try {
    const { name, email, subject, message } = c.req.valid('json');
    
    // Insert contact message into database
    const result = await c.env.DB.prepare(
      'INSERT INTO contact_messages (name, email, subject, message, created_at, updated_at) VALUES (?, ?, ?, ?, datetime("now"), datetime("now"))'
    ).bind(name, email, subject || '', message).run();

    if (!result.success) {
      throw new Error('Failed to save message');
    }

    return c.json({
      success: true,
      message: 'Thank you for your message! I\'ll get back to you soon.',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return c.json(
      {
        success: false,
        message: 'Sorry, there was an error sending your message. Please try again.',
      },
      500
    );
  }
});

// Health check endpoint
app.get('/api/health', (c) => {
  return c.json({ status: 'healthy' });
});

export default app;
