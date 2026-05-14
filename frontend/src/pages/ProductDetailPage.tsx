import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiClient } from '@/lib/api';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { Star, ShoppingCart } from 'lucide-react';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return;
        const res = await apiClient.getProductById(id);
        setProduct(res.data.data);

        // Fetch related products
        const relatedRes = await apiClient.getProducts({
          category: res.data.data.category,
          limit: 4,
        });
        setRelatedProducts(relatedRes.data.data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!product) return <div className="text-center py-12">Product not found</div>;

  const handleAddToCart = () => {
    addToCart({
      productId: product._id,
      quantity,
      price: product.price,
      title: product.title,
      image: product.image,
    });
  };

  return (
    <main className="min-h-screen container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div>
          <img
            src={product.image}
            alt={product.title}
            className="w-full rounded-lg"
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  fill={i < Math.round(product.rating || 4) ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <span className="text-gray-600">({product.rating} / 5)</span>
          </div>

          {/* Price */}
          <div className="mb-6">
            <div className="text-3xl font-bold text-gray-900">
              ₹{product.price.toLocaleString()}
            </div>
            {product.originalPrice && (
              <div className="text-lg line-through text-gray-500">
                ₹{product.originalPrice.toLocaleString()}
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Stock */}
          <div className="mb-6">
            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
              {product.stock > 0 ? `In Stock (${product.stock} items)` : 'Out of Stock'}
            </span>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6 flex items-center gap-4">
            <label className="font-semibold">Quantity:</label>
            <div className="flex items-center border rounded">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-12 text-center border-l border-r py-2"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 flex items-center justify-center gap-2 font-bold text-lg"
          >
            <ShoppingCart />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold mb-8">Related Products</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.map((prod: any) => (
              <ProductCard
                key={prod._id}
                id={prod._id}
                title={prod.title}
                price={prod.price}
                originalPrice={prod.originalPrice}
                image={prod.image}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
