'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { productService, Product } from "@/services/product.service";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Title from "@/components/ui/Title";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getProductById(resolvedParams.id);
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-4 text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h3 className="text-lg font-semibold text-red-900 mb-2">Product Not Found</h3>
          <p className="text-red-700">{error || 'This product does not exist'}</p>
        </div>
        <button
          onClick={() => router.push('/')}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors group"
      >
        <svg
          className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span className="font-medium">Back</span>
      </button>

      {product.productImageUrl ? (
        <img
          src={product.productImageUrl}
          alt={product.title}
          className="w-full h-96 object-cover rounded-xl"
        />
      ) : (
        <div className="w-full h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
          <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex justify-between items-start">
          <Title level="h2">{product.title}</Title>
          <div className="flex gap-2 flex-wrap">
            <Badge
              label={product.availability ? "Available" : "Out of stock"}
              status={product.availability ? "available" : "out"}
            />
            {product.isAdminProduct && (
              <Badge label="👑 Admin Only" status="available" />
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>By {product.creator?.name || 'Unknown'}</span>
          <span>•</span>
          <span>{new Date(product.createdAt).toLocaleDateString()}</span>
        </div>

        <p className="text-text-secondary leading-relaxed">{product.description}</p>

        <div className="flex justify-between items-center pt-4 border-t">
          <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
          <Button disabled={!product.availability}>
            {product.availability ? 'Add to Cart' : 'Out of Stock'}
          </Button>
        </div>
      </div>
    </div>
  );
}
