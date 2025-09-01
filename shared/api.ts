/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Quote request form data type
 */
export interface QuoteRequestData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  pickupLocation: string;
  destination: string;
  petType: string;
  petWeight: string;
  preferredDate?: string;
  additionalInfo?: string;
}

/**
 * Quote request API response type
 */
export interface QuoteRequestResponse {
  success: boolean;
  message: string;
  errors?: Array<{
    path: string[];
    message: string;
  }>;
}

/**
 * Review submission data type
 */
export interface ReviewSubmissionData {
  customerName: string;
  petName: string;
  petType: string;
  transportRoute: string;
  rating: number;
  reviewText: string;
  photoFile: File | null;
}

/**
 * Review submission API response type
 */
export interface ReviewSubmissionResponse {
  success: boolean;
  message: string;
}

/**
 * Stored review data type
 */
export interface StoredReview {
  customerName: string;
  customerEmail: string;
  petName: string;
  petType: string;
  transportRoute: string;
  rating: number;
  reviewText: string;
  submittedAt: string;
  photoPath?: string;
  photoUrl?: string;
}

/**
 * Get reviews API response type
 */
export interface GetReviewsResponse {
  success: boolean;
  reviews: StoredReview[];
}
