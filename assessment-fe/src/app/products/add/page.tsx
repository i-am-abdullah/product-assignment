"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Dropdown from "@/components/ui/Dropdown";
import Checkbox from "@/components/ui/Checkbox";
import Button from "@/components/ui/Button";
import Title from "@/components/ui/Title";
import { productService } from "@/services/product.service";
import { authService } from "@/services/auth.service";

export default function AddProductPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [availability, setAvailability] = useState<"available" | "out-of-stock">("available");
  const [isAdminProduct, setIsAdminProduct] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const user = authService.getStoredUser();
    if (!user) {
      router.push('/auth/login');
      return;
    }
    setUserRole(user.role);
    
    if (user.role !== 'ADMIN') {
      router.push('/');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (!title || !description || !price) {
        setError('Please fill in all required fields');
        return;
      }

      await productService.createProduct({
        title,
        description,
        availability: availability === "available",
        price: Number(price),
        isAdminProduct,
        productImageUrl: imageUrl || undefined,
      });

      setSuccess('Product created successfully!');
      
      setTitle("");
      setImageUrl("");
      setDescription("");
      setPrice("");
      setAvailability("available");
      setIsAdminProduct(false);

      setTimeout(() => {
        router.push('/');
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  const availabilityOptions = [
    { label: "Available", value: "available" },
    { label: "Out of Stock", value: "out-of-stock" },
  ];

  if (userRole === null) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-6 bg-white rounded-xl shadow-sm">
      <div className="space-y-2">
        <Title level="h2">Add New Product</Title>
        <p className="text-sm text-gray-600">Create a new product for the catalog</p>
      </div>

      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-600 font-medium">{success}</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          label="Title"
          placeholder="Enter product title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          disabled={loading}
        />

        <Input
          label="Image URL (Optional)"
          placeholder="https://example.com/image.jpg"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          disabled={loading}
        />

        <Input
          label="Price"
          placeholder="Enter price"
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
          disabled={loading}
        />

        <Textarea
          label="Description"
          placeholder="Enter product description (min 10 characters)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          disabled={loading}
        />

        <Dropdown
          label="Availability"
          options={availabilityOptions}
          value={availability}
          onChange={(e) =>
            setAvailability(e.target.value as "available" | "out-of-stock")
          }
          disabled={loading}
        />

        <div className="pt-2 border-t border-gray-200">
          <Checkbox
            id="isAdminProduct"
            label="Admin Only Product"
            description="Only admins will be able to see this product. Regular users won't see it in the catalog."
            checked={isAdminProduct}
            onChange={(e) => setIsAdminProduct(e.target.checked)}
            disabled={loading}
          />
        </div>

        <Button type="submit" className="mt-4 w-full" disabled={loading}>
          {loading ? 'Creating Product...' : 'Create Product'}
        </Button>
      </form>
    </div>
  );
}
