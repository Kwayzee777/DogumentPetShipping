import { Request, Response } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads/reviews";
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename with timestamp
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, `review-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check if file is an image
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

// Create email transporter
function createEmailTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER || "your-email@gmail.com",
      pass: process.env.EMAIL_PASSWORD || "your-app-password",
    },
  });
}

// Format review email content
function formatReviewEmailContent(data: any, photoPath?: string): string {
  return `
New Customer Review & Photo - Dogument Pet Shipping

Review Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Customer Name: ${data.customerName}
Pet Name: ${data.petName}
Pet Type: ${data.petType}
Transport Route: ${data.transportRoute}
Rating: ${data.rating}/5 stars

Review:
${data.reviewText}

Photo Information:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${photoPath ? `Photo uploaded: ${photoPath}` : "No photo submitted"}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This review was submitted through the Dogument Pet Shipping website.
Please review and consider featuring on the testimonials page.
  `.trim();
}

export const handleReviewSubmission = [
  upload.single("petPhoto"),
  async (req: Request, res: Response) => {
    try {
      const {
        customerName,
        customerEmail,
        petName,
        petType,
        transportRoute,
        rating,
        reviewText,
      } = req.body;

      // Validate required fields
      if (
        !customerName ||
        !customerEmail ||
        !petName ||
        !petType ||
        !transportRoute ||
        !rating ||
        !reviewText
      ) {
        return res.status(400).json({
          success: false,
          message: "All fields are required except photo.",
        });
      }

      // Validate rating
      const ratingNum = parseInt(rating);
      if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
        return res.status(400).json({
          success: false,
          message: "Rating must be between 1 and 5.",
        });
      }

      // Validate review length
      if (reviewText.length < 50) {
        return res.status(400).json({
          success: false,
          message: "Review must be at least 50 characters long.",
        });
      }

      const reviewData = {
        customerName,
        customerEmail,
        petName,
        petType,
        transportRoute,
        rating: ratingNum,
        reviewText,
        submittedAt: new Date().toISOString(),
        photoPath: req.file?.path || null,
      };

      // Save review data to a JSON file (in production, use a database)
      const reviewsDir = "uploads/reviews";
      const reviewsFile = path.join(reviewsDir, "reviews.json");

      // Ensure directory exists
      if (!fs.existsSync(reviewsDir)) {
        fs.mkdirSync(reviewsDir, { recursive: true });
      }

      let reviews = [];

      if (fs.existsSync(reviewsFile)) {
        const reviewsData = fs.readFileSync(reviewsFile, "utf8");
        reviews = JSON.parse(reviewsData);
      }

      reviews.push(reviewData);
      fs.writeFileSync(reviewsFile, JSON.stringify(reviews, null, 2));

      // Create email transporter
      const transporter = createEmailTransporter();

      // Email to business owner
      const emailOptions = {
        from: process.env.EMAIL_USER || "noreply@dogument.com",
        to: "venomsgtr@gmail.com",
        subject: `New Review Submitted - ${customerName} (${ratingNum}/5 stars)`,
        text: formatReviewEmailContent(reviewData, req.file?.path),
        attachments: req.file
          ? [
              {
                filename: req.file.originalname,
                path: req.file.path,
              },
            ]
          : [],
      };

      // Customer confirmation email
      const customerEmailOptions = {
        from: process.env.EMAIL_USER || "noreply@dogument.com",
        to: customerEmail,
        subject: "Thank you for your review - Dogument Pet Shipping",
        text: `
Dear ${customerName},

Thank you for taking the time to share your experience with Dogument Pet Shipping!

Your Review Details:
• Pet: ${petName} (${petType})
• Transport Route: ${transportRoute}
• Rating: ${ratingNum}/5 stars

We greatly appreciate your feedback and may feature your review on our website to help other pet families. Your photo${req.file ? " has been" : " was not"} included with your submission.

If you have any questions or need our services again, please don't hesitate to contact us at (415) 535-3078.

Best regards,
The Dogument Pet Shipping Team

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Professional Pet Transport • Licensed & Insured • 24/7 Support
        `.trim(),
      };

      // Send emails
      await transporter.sendMail(emailOptions);

      res.json({
        success: true,
        message: `Thank you ${customerName}! Your ${ratingNum}-star review${req.file ? " and photo" : ""} has been submitted successfully. We appreciate your feedback!`,
      });
    } catch (error) {
      console.error("Review submission error:", error);

      res.status(500).json({
        success: false,
        message: "Failed to submit review. Please try again later.",
      });
    }
  },
];
