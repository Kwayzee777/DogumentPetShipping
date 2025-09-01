import { RequestHandler } from "express";
import fs from "fs";
import path from "path";

export const getReviews: RequestHandler = async (req, res) => {
  try {
    const reviewsFile = path.join("uploads/reviews", "reviews.json");

    if (!fs.existsSync(reviewsFile)) {
      return res.json({ success: true, reviews: [] });
    }

    const reviewsData = fs.readFileSync(reviewsFile, "utf8");
    const reviews = JSON.parse(reviewsData);

    // Sort reviews by submission date (newest first)
    reviews.sort((a: any, b: any) => {
      return (
        new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
    });

    // Format the photo paths to be accessible via URL
    const formattedReviews = reviews.map((review: any) => ({
      ...review,
      photoUrl: review.photoPath ? `/${review.photoPath}` : null,
      submittedAt: new Date(review.submittedAt).toLocaleDateString(),
    }));

    res.json({
      success: true,
      reviews: formattedReviews,
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch reviews",
    });
  }
};
