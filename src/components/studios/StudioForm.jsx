"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { apiRequest } from "@/lib/api";
import { uploadImage } from "@/lib/uploadImage";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const isValidUrl = (value) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

const categories = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
];

const amenitiesList = [
  "Wi-Fi",
  "Lighting Equipment",
  "Air Conditioning",
  "Soundproofing",
  "Parking",
  "Green Screen",
  "Furniture",
  "Power Backup",
];

export default function StudioForm({ user, studio }) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [amenities, setAmenities] = useState(studio?.amenities || []);

  // Select or unselect amenities
  const handleAmenity = (amenity) => {
    setAmenities((previous) =>
      previous.includes(amenity)
        ? previous.filter((item) => item !== amenity)
        : [...previous, amenity]
    );
  };

  // Submit studio form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const formData = new FormData(e.currentTarget);

    const title = formData.get("title").trim();
    const category = formData.get("category");
    const hourlyRate = Number(formData.get("hourlyRate"));
    const securityDeposit = Number(formData.get("securityDeposit"));
    const capacity = Number(formData.get("capacity"));
    const location = formData.get("location").trim();
    const imageUrl = formData.get("image").trim();
    const imageFile = formData.get("imageFile");
    const overview = formData.get("overview").trim();
    const gallery = formData
      .get("gallery")
      .split("\n")
      .map((url) => url.trim())
      .filter(Boolean);

    const hasFile = imageFile?.size > 0;

    // Basic validation
    if (!title || !category || !location || !overview) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!imageUrl && !hasFile) {
      toast.error("Please upload an image or enter an image URL.");
      return;
    }

    if (!categories.includes(category)) {
      toast.error("Please select a valid category.");
      return;
    }

    if (!Number.isFinite(hourlyRate) || hourlyRate <= 0) {
      toast.error("Please enter a valid hourly rate.");
      return;
    }

    if (!Number.isFinite(securityDeposit) || securityDeposit < 0) {
      toast.error("Please enter a valid security deposit.");
      return;
    }

    if (!Number.isInteger(capacity) || capacity < 1) {
      toast.error("Capacity must be at least 1.");
      return;
    }

    if (!hasFile && !isValidUrl(imageUrl)) {
      toast.error("Please enter a valid image URL.");
      return;
    }

    if (!gallery.every(isValidUrl)) {
      toast.error("Every gallery image must be a valid URL.");
      return;
    }

    if (!user?.name || !user?.email) {
      toast.error("User information is missing. Please log in again.");
      return;
    }

    setLoading(true);

    try {
      const image = hasFile ? await uploadImage(imageFile) : imageUrl;

      const data = {
        title,
        category,
        hourlyRate,
        securityDeposit,
        capacity,
        location,
        image,
        gallery,
        overview,
        amenities,
        hostName: user.name,
        hostEmail: user.email,
      };

      if (studio) {
        await apiRequest(`/api/studios/${studio._id}`, {
          method: "PATCH",
          body: JSON.stringify(data),
        });

        toast.success("Studio updated successfully!");
      } else {
        await apiRequest("/api/studios", {
          method: "POST",
          body: JSON.stringify(data),
        });

        toast.success("Studio published successfully!");
      }

      router.push("/my-listings");
      router.refresh();
    } catch (error) {
      console.error("Studio form error:", error);

      toast.error(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Studio Information */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Studio Title
          </label>

          <Input
            name="title"
            defaultValue={studio?.title || ""}
            placeholder="Professional photography studio"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Category
          </label>

          <select
            name="category"
            defaultValue={studio?.category || ""}
            required
            disabled={loading}
            className="h-10 w-full rounded-lg border bg-white px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Select Category</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Hourly Rate ($)
          </label>

          <Input
            name="hourlyRate"
            type="number"
            min="1"
            step="0.01"
            defaultValue={studio?.hourlyRate ?? ""}
            placeholder="50"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Security Deposit ($)
          </label>

          <Input
            name="securityDeposit"
            type="number"
            min="0"
            step="0.01"
            defaultValue={studio?.securityDeposit ?? ""}
            placeholder="100"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Maximum Capacity
          </label>

          <Input
            name="capacity"
            type="number"
            min="1"
            step="1"
            defaultValue={studio?.capacity ?? ""}
            placeholder="10"
            required
            disabled={loading}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Location / Address
          </label>

          <Input
            name="location"
            defaultValue={studio?.location || ""}
            placeholder="Dhaka, Bangladesh"
            required
            disabled={loading}
          />
        </div>
      </div>

      {/* Studio Image */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Upload Studio Image
          </label>

          <Input
            name="imageFile"
            type="file"
            accept="image/*"
            disabled={loading}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Or Studio Image URL
          </label>

          <Input
            name="image"
            type="url"
            defaultValue={studio?.image || ""}
            placeholder="https://example.com/studio.jpg"
            disabled={loading}
          />
        </div>
      </div>

      {/* Gallery Images */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Gallery Image URLs (one per line, optional)
        </label>

        <Textarea
          name="gallery"
          defaultValue={studio?.gallery?.join("\n") || ""}
          placeholder={"https://example.com/photo-1.jpg\nhttps://example.com/photo-2.jpg"}
          rows={3}
          disabled={loading}
        />
      </div>

      {/* Amenities */}
      <div>
        <p className="mb-3 text-sm font-medium">Amenities</p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {amenitiesList.map((amenity) => (
            <label
              key={amenity}
              className="flex cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                checked={amenities.includes(amenity)}
                onChange={() => handleAmenity(amenity)}
                disabled={loading}
                className="size-4 accent-[#a65a3c]"
              />

              {amenity}
            </label>
          ))}
        </div>
      </div>

      {/* Studio Overview */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Detailed Overview
        </label>

        <Textarea
          name="overview"
          defaultValue={studio?.overview || ""}
          placeholder="Describe your studio, equipment and facilities..."
          rows={6}
          required
          disabled={loading}
        />
      </div>

      {/* Host Information */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Host Name</label>

          <Input value={user?.name || ""} readOnly />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Host Email</label>

          <Input value={user?.email || ""} readOnly />
        </div>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={loading}
        className="h-11 w-full bg-[#a65a3c] hover:bg-[#87472f]"
      >
        {loading
          ? "Please wait..."
          : studio
            ? "Update Studio"
            : "Publish Studio"}
      </Button>
    </form>
  );
}
