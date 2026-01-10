import Card from "@/components/ui/Card";
import Title from "@/components/ui/Title";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Link from "next/link";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card>
      {product.productImageUrl ? (
        <img
          src={product.productImageUrl}
          alt={product.title}
          className="w-full h-48 object-cover rounded-t-xl"
        />
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-xl flex items-center justify-center">
          <svg
            className="w-16 h-16 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
      )}

      <div className="flex flex-col gap-3 p-4">
        <div className="flex gap-2 flex-wrap">
          <Badge
            label={product.availability ? "Available" : "Out of stock"}
            status={product.availability ? "available" : "out"}
          />
          {product.isAdminProduct && (
            <Badge
              label="👑 Admin Only"
              status="available"
            />
          )}
        </div>

        <Title level="h4">{product.title}</Title>

        <p className="text-sm text-text-secondary line-clamp-3">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-auto">
          <span className="font-semibold text-lg">${product.price.toFixed(2)}</span>

          <Link href={`/products/${product.id}`}>
            <Button>View Details</Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
