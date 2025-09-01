import { RequestHandler } from "express";
import nodemailer from "nodemailer";
import { z } from "zod";

// Validation schema for quote request
const QuoteRequestSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(1, "Phone number is required"),
  pickupLocation: z.string().min(1, "Pickup location is required"),
  destination: z.string().min(1, "Destination is required"),
  petType: z.string().min(1, "Pet type is required"),
  petWeight: z.string().min(1, "Pet weight is required"),
  preferredDate: z.string().optional(),
  additionalInfo: z.string().optional(),
});

type QuoteRequest = z.infer<typeof QuoteRequestSchema>;

// Create email transporter (using Gmail SMTP)
function createEmailTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER || "your-email@gmail.com",
      pass: process.env.EMAIL_PASSWORD || "your-app-password",
    },
  });
}

// Format email content
function formatEmailContent(data: QuoteRequest): string {
  return `
New Quote Request - Dogument Pet Shipping

Customer Information:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: ${data.firstName} ${data.lastName}
Email: ${data.email}
Phone: ${data.phone}

Transport Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Pickup Location: ${data.pickupLocation}
Destination: ${data.destination}
Pet Type: ${data.petType}
Pet Weight: ${data.petWeight}
Preferred Date: ${data.preferredDate || "Not specified"}

Additional Information:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${data.additionalInfo || "None provided"}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This quote request was submitted through the Dogument Pet Shipping website.
Please respond to the customer within 2 hours as promised.
  `.trim();
}

export const handleQuoteRequest: RequestHandler = async (req, res) => {
  try {
    // Validate request data
    const validationResult = QuoteRequestSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid form data",
        errors: validationResult.error.errors,
      });
    }

    const quoteData = validationResult.data;

    // Check if email is configured
    const emailConfigured = process.env.EMAIL_USER && process.env.EMAIL_PASSWORD;
    
    console.log("📧 Email configuration check:", {
      emailUser: process.env.EMAIL_USER ? "✅ Set" : "❌ Missing",
      emailPassword: process.env.EMAIL_PASSWORD ? "✅ Set" : "❌ Missing",
      configured: emailConfigured
    });
    
    if (emailConfigured) {
      try {
        // Create email transporter
        const transporter = createEmailTransporter();

        // Email to business owner
        const businessEmailOptions = {
          from: process.env.EMAIL_USER || "noreply@dogument.com",
          to: "venomsgtr@gmail.com",
          subject: `New Quote Request - ${quoteData.firstName} ${quoteData.lastName}`,
          text: formatEmailContent(quoteData),
        };

        // Confirmation email to customer
        const customerEmailOptions = {
          from: process.env.EMAIL_USER || "noreply@dogument.com",
          to: quoteData.email,
          subject: "Quote Request Received - Dogument Pet Shipping",
          text: `
Dear ${quoteData.firstName},

Thank you for requesting a quote from Dogument Pet Shipping!

We have received your request for pet transport from ${quoteData.pickupLocation} to ${quoteData.destination}.

Our team will review your request and provide you with a personalized quote within 2 hours during business hours.

Request Details:
• Pet Type: ${quoteData.petType}
• Pet Weight: ${quoteData.petWeight}
• Preferred Date: ${quoteData.preferredDate || "Not specified"}

If you have any urgent questions, please call us at (415) 535-3078.

Best regards,
The Dogument Pet Shipping Team

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Professional Pet Transport • Licensed & Insured • 24/7 Support
          `.trim(),
        };

        // Send emails
        await Promise.all([
          transporter.sendMail(businessEmailOptions),
          transporter.sendMail(customerEmailOptions),
        ]);

        console.log(`✅ Quote request submitted successfully for ${quoteData.firstName} ${quoteData.lastName}`);
        console.log(`📧 Emails sent to: ${quoteData.email} and venomsgtr@gmail.com`);
      } catch (emailError) {
        console.error("❌ Email sending failed:", emailError);
        console.error("Email error details:", {
          code: emailError.code,
          command: emailError.command,
          response: emailError.response,
          responseCode: emailError.responseCode
        });
        // Continue without failing the request - log the quote request instead
        console.log("Quote request data (email failed):", JSON.stringify(quoteData, null, 2));
      }
    } else {
      // Email not configured - log the quote request for development
      console.log("Email not configured. Quote request received:");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log(formatEmailContent(quoteData));
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    }

    res.json({
      success: true,
      message: emailConfigured 
        ? "Quote request submitted successfully! We'll respond within 2 hours."
        : "Quote request received! We'll respond within 2 hours. (Development mode - check server logs)",
    });
  } catch (error) {
    console.error("Quote request error:", error);

    res.status(500).json({
      success: false,
      message:
        "Failed to submit quote request. Please try again or call us directly at (415) 535-3078.",
    });
  }
};
