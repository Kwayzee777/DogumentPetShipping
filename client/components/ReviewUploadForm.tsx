import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  Star,
  CheckCircle,
  AlertTriangle,
  X,
  Camera,
  User,
} from "lucide-react";

interface ReviewData {
  customerName: string;
  customerEmail: string;
  petName: string;
  petType: string;
  transportRoute: string;
  rating: number;
  reviewText: string;
  photoFile: File | null;
}

interface ReviewUploadResponse {
  success: boolean;
  message: string;
}

export function ReviewUploadForm() {
  const [formData, setFormData] = useState<ReviewData>({
    customerName: "",
    customerEmail: "",
    petName: "",
    petType: "",
    transportRoute: "",
    rating: 5,
    reviewText: "",
    photoFile: null,
  });

  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setSubmitStatus({
          type: "error",
          message: "Please select a valid image file (JPG, PNG, GIF, etc.)",
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setSubmitStatus({
          type: "error",
          message: "Image file must be smaller than 5MB",
        });
        return;
      }

      setFormData((prev) => ({ ...prev, photoFile: file }));

      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setSubmitStatus({ type: null, message: "" });
    }
  };

  const removePhoto = () => {
    setFormData((prev) => ({ ...prev, photoFile: null }));
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl("");
    }
  };

  const handleStarClick = (rating: number) => {
    setFormData((prev) => ({ ...prev, rating }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      // Create FormData for file upload
      const submitData = new FormData();
      submitData.append("customerName", formData.customerName);
      submitData.append("customerEmail", formData.customerEmail);
      submitData.append("petName", formData.petName);
      submitData.append("petType", formData.petType);
      submitData.append("transportRoute", formData.transportRoute);
      submitData.append("rating", formData.rating.toString());
      submitData.append("reviewText", formData.reviewText);

      if (formData.photoFile) {
        submitData.append("petPhoto", formData.photoFile);
      }

      const response = await fetch("/api/submit-review", {
        method: "POST",
        body: submitData,
      });

      const result: ReviewUploadResponse = await response.json();

      if (result.success) {
        setSubmitStatus({
          type: "success",
          message: result.message,
        });

        // Reset form
        setFormData({
          customerName: "",
          customerEmail: "",
          petName: "",
          petType: "",
          transportRoute: "",
          rating: 5,
          reviewText: "",
          photoFile: null,
        });

        if (previewUrl) {
          URL.revokeObjectURL(previewUrl);
          setPreviewUrl("");
        }
      } else {
        setSubmitStatus({
          type: "error",
          message: result.message,
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Failed to submit review. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Camera className="w-6 h-6 text-primary" />
          Share Your Pet's Journey
        </CardTitle>
        <p className="text-muted-foreground">
          Upload a photo of your pet and share your experience with Dogument Pet
          Shipping to help other pet families.
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {submitStatus.type && (
            <div
              className={`p-4 rounded-lg border ${
                submitStatus.type === "success"
                  ? "bg-green-50 border-green-200 text-green-800"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              <div className="flex items-center gap-2">
                {submitStatus.type === "success" ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <AlertTriangle className="w-5 h-5" />
                )}
                <p className="font-medium">{submitStatus.message}</p>
              </div>
            </div>
          )}

          {/* Photo Upload Section */}
          <div className="space-y-4">
            <Label className="text-base font-semibold">Pet Photo</Label>

            {!previewUrl ? (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
                <input
                  type="file"
                  id="petPhoto"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  disabled={isSubmitting}
                />
                <label htmlFor="petPhoto" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-600 mb-2">
                    Upload a photo of your pet
                  </p>
                  <p className="text-sm text-gray-500">
                    PNG, JPG, GIF up to 5MB
                  </p>
                  <Button type="button" variant="outline" className="mt-4">
                    Choose Photo
                  </Button>
                </label>
              </div>
            ) : (
              <div className="relative">
                <img
                  src={previewUrl}
                  alt="Pet preview"
                  className="w-full h-64 object-cover rounded-lg border"
                />
                <button
                  type="button"
                  onClick={removePhoto}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  disabled={isSubmitting}
                >
                  <X className="w-4 h-4" />
                </button>
                <Badge className="absolute bottom-2 left-2 bg-green-500">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Photo uploaded
                </Badge>
              </div>
            )}
          </div>

          {/* Customer Information */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customerName">Your Name *</Label>
              <Input
                id="customerName"
                placeholder="John Smith"
                value={formData.customerName}
                onChange={handleInputChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <Label htmlFor="customerEmail">Your Email *</Label>
              <Input
                id="customerEmail"
                type="email"
                placeholder="john@example.com"
                value={formData.customerEmail}
                onChange={handleInputChange}
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="petName">Pet's Name *</Label>
              <Input
                id="petName"
                placeholder="Buddy"
                value={formData.petName}
                onChange={handleInputChange}
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <Label htmlFor="petType">Pet Type *</Label>
              <Input
                id="petType"
                placeholder="Golden Retriever"
                value={formData.petType}
                onChange={handleInputChange}
                required
                disabled={isSubmitting}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="transportRoute">Transport Route *</Label>
            <Input
              id="transportRoute"
              placeholder="California → New York"
              value={formData.transportRoute}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Rating Section */}
          <div>
            <Label className="text-base font-semibold">Your Rating *</Label>
            <div className="flex items-center gap-2 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleStarClick(star)}
                  className="transition-colors"
                  disabled={isSubmitting}
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= formData.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-muted-foreground">
                {formData.rating}/5 stars
              </span>
            </div>
          </div>

          {/* Review Text */}
          <div>
            <Label htmlFor="reviewText">Your Review *</Label>
            <Textarea
              id="reviewText"
              placeholder="Tell us about your experience with Dogument Pet Shipping. How was the service? How did your pet handle the journey? Any special moments you'd like to share?"
              rows={5}
              value={formData.reviewText}
              onChange={handleInputChange}
              required
              disabled={isSubmitting}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Minimum 50 characters ({formData.reviewText.length}/50)
            </p>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting || formData.reviewText.length < 50}
          >
            {isSubmitting ? "Submitting..." : "Submit Review & Photo"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            By submitting this review, you consent to us using your photo and
            review on our website and marketing materials. Your personal
            information will be kept private.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
