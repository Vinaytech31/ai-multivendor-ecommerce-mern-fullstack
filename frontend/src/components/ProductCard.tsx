import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  badge?: string;
}

export const ProductCard = ({
  id,
  title,
  price,
  originalPrice,
  image,
  rating = 4,
  badge,
}: ProductCardProps) => {
  const { addToCart } = useCart();
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
      <Link to={`/product/${id}`} className="relative overflow-hidden block">
        <div className="relative">
          <img src={image} alt={title} className="w-full h-48 object-cover hover:scale-110 transition-transform" />
          {badge && (
            <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
              {badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/product/${id}`} className="text-sm font-medium line-clamp-2 hover:text-blue-600">
          {title}
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill={i < Math.round(rating) ? 'currentColor' : 'none'} />
            ))}
          </div>
          <span className="text-xs text-gray-500">({rating})</span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">₹{price.toLocaleString()}</span>
          {originalPrice && (
            <span className="text-sm line-through text-gray-500">₹{originalPrice.toLocaleString()}</span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={() => addToCart({ productId: id, quantity: 1, price })}
          className="w-full mt-3 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition flex items-center justify-center gap-2"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};
