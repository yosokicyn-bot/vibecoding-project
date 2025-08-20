import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactNotification } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { fullName, whatsapp, email, selectedPackage } = req.body;

      // Validate required fields
      if (!fullName || !whatsapp || !email || !selectedPackage) {
        return res.status(400).json({ 
          error: "Missing required fields" 
        });
      }

      // Store contact in database
      const contact = await storage.createContact({
        fullName,
        whatsapp,
        email,
        selectedPackage
      });

      // Generate WhatsApp link for immediate contact
      const whatsappMessage = `New client inquiry from Vibecoding website:

Name: ${fullName}
Package: ${selectedPackage}
WhatsApp: ${whatsapp}
Email: ${email}`;

      const whatsappLink = `https://wa.me/213671909141?text=${encodeURIComponent(whatsappMessage)}`;

      // Log the contact prominently
      console.log('\n========================================');
      console.log('🚀 NEW CLIENT INQUIRY RECEIVED!');
      console.log('========================================');
      console.log(`Name: ${fullName}`);
      console.log(`Package: ${selectedPackage}`);
      console.log(`WhatsApp: ${whatsapp}`);
      console.log(`Email: ${email}`);
      console.log(`WhatsApp Link: ${whatsappLink}`);
      console.log('========================================\n');

      // Try to send email notification (but don't fail if it doesn't work)
      try {
        await sendContactNotification({
          fullName,
          whatsapp, 
          email,
          selectedPackage
        });
        console.log('✅ Email notification sent successfully');
      } catch (error) {
        console.log('⚠️ Email notification failed - but form submission successful');
        console.log('Client info is logged above for manual follow-up');
      }

      res.json({ 
        success: true,
        message: "Contact information received successfully"
      });

    } catch (error) {
      console.error('Contact form submission error:', error);
      res.status(500).json({ 
        error: "Failed to process contact form" 
      });
    }
  });

  // Get all contacts endpoint (for viewing submissions)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json({ contacts });
    } catch (error) {
      console.error('Failed to fetch contacts:', error);
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
