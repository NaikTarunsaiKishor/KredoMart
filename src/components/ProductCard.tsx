import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleQuickAddToCart = () => {
    if (!product.inStock) return;
    
    // Add to cart with default size and color
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    
    addToCart(product, defaultSize, defaultColor, 1);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="card-product group">
      <div className="relative overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-success text-success-foreground font-medium">
              NEW
            </Badge>
          )}
          {product.discount && (
            <Badge className="bg-destructive text-destructive-foreground font-medium">
              {product.discount}% OFF
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="secondary" className="bg-muted text-muted-foreground">
              Out of Stock
            </Badge>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button size="icon" variant="secondary" className="w-9 h-9 rounded-full bg-background/80 hover:bg-background">
            <Heart className="w-4 h-4" />
          </Button>
          <Button 
            size="icon" 
            variant="secondary" 
            className="w-9 h-9 rounded-full bg-background/80 hover:bg-background"
            disabled={!product.inStock}
            onClick={handleQuickAddToCart}
          >
            <ShoppingBag className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-foreground ml-1">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <span className="text-sm text-muted-foreground">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Colors */}
        <div className="flex items-center gap-1 mb-3">
          <span className="text-xs text-muted-foreground mr-2">Colors:</span>
          {product.colors.slice(0, 4).map((color, index) => (
            <div
              key={index}
              className="w-4 h-4 rounded-full border border-border"
              style={{ 
                backgroundColor: color.toLowerCase() === 'white' ? '#ffffff' : 
                               color.toLowerCase() === 'black' ? '#000000' :
                               color.toLowerCase() === 'red' ? '#ef4444' :
                               color.toLowerCase() === 'blue' ? '#3b82f6' :
                               color.toLowerCase() === 'green' ? '#22c55e' :
                               color.toLowerCase() === 'pink' ? '#ec4899' :
                               color.toLowerCase() === 'yellow' ? '#eab308' :
                               color.toLowerCase() === 'purple' ? '#a855f7' :
                               color.toLowerCase() === 'gray' ? '#6b7280' :
                               color.toLowerCase() === 'navy' ? '#1e3a8a' :
                               color.toLowerCase() === 'brown' ? '#a3624d' :
                               color.toLowerCase() === 'burgundy' ? '#7c2d12' :
                               '#9ca3af'
              }}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-xs text-muted-foreground">+{product.colors.length - 4}</span>
          )}
        </div>

        {/* Sizes */}
        <div className="flex items-center gap-1">
          <span className="text-xs text-muted-foreground mr-2">Sizes:</span>
          <div className="flex gap-1">
            {product.sizes.slice(0, 5).map((size, index) => (
              <span key={index} className="text-xs px-2 py-1 bg-muted/50 rounded text-muted-foreground">
                {size}
              </span>
            ))}
            {product.sizes.length > 5 && (
              <span className="text-xs px-2 py-1 bg-muted/50 rounded text-muted-foreground">
                +{product.sizes.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;