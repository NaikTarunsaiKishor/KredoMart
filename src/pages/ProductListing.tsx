import { useState, useMemo } from 'react';
import { Filter, Grid, List, SortAsc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import ProductCard from '@/components/ProductCard';
import { products, getProductsByCategory, categories } from '@/data/products';

interface ProductListingProps {
  category?: string;
}

const ProductListing = ({ category }: ProductListingProps) => {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);

  // Get products based on category
  const allProducts = useMemo(() => {
    return category ? getProductsByCategory(category) : products;
  }, [category]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = allProducts.filter(product => {
      // Price filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      // Size filter
      if (selectedSizes.length > 0 && !selectedSizes.some(size => product.sizes.includes(size))) {
        return false;
      }

      // Color filter
      if (selectedColors.length > 0 && !selectedColors.some(color => product.colors.includes(color))) {
        return false;
      }

      // Sub-category filter
      if (selectedSubCategories.length > 0 && !selectedSubCategories.includes(product.subCategory)) {
        return false;
      }

      return true;
    });

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'discount':
        filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default:
        // Featured - keep original order
        break;
    }

    return filtered;
  }, [allProducts, sortBy, priceRange, selectedSizes, selectedColors, selectedSubCategories]);

  const categoryInfo = categories.find(cat => cat.id === category);
  const pageTitle = categoryInfo ? `${categoryInfo.name}'s Fashion` : 'All Products';

  // Get unique values for filters
  const allSizes = [...new Set(allProducts.flatMap(p => p.sizes))];
  const allColors = [...new Set(allProducts.flatMap(p => p.colors))];
  const allSubCategories = [...new Set(allProducts.map(p => p.subCategory))];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-gradient mb-4">{pageTitle}</h1>
          <p className="text-muted-foreground text-lg">
            Discover {filteredProducts.length} amazing products in our {category || 'complete'} collection
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 flex-shrink-0`}>
            <Card className="p-6 sticky top-24">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filters
              </h3>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-foreground mb-3">Price Range</h4>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={10000}
                  min={0}
                  step={100}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{formatPrice(priceRange[0])}</span>
                  <span>{formatPrice(priceRange[1])}</span>
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-6">
                <h4 className="font-medium text-foreground mb-3">Sizes</h4>
                <div className="space-y-2">
                  {allSizes.map(size => (
                    <div key={size} className="flex items-center space-x-2">
                      <Checkbox
                        id={`size-${size}`}
                        checked={selectedSizes.includes(size)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedSizes([...selectedSizes, size]);
                          } else {
                            setSelectedSizes(selectedSizes.filter(s => s !== size));
                          }
                        }}
                      />
                      <label htmlFor={`size-${size}`} className="text-sm text-foreground cursor-pointer">
                        {size}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-6">
                <h4 className="font-medium text-foreground mb-3">Colors</h4>
                <div className="space-y-2">
                  {allColors.slice(0, 10).map(color => (
                    <div key={color} className="flex items-center space-x-2">
                      <Checkbox
                        id={`color-${color}`}
                        checked={selectedColors.includes(color)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedColors([...selectedColors, color]);
                          } else {
                            setSelectedColors(selectedColors.filter(c => c !== color));
                          }
                        }}
                      />
                      <label htmlFor={`color-${color}`} className="text-sm text-foreground cursor-pointer flex items-center gap-2">
                        <div 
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
                                           '#9ca3af'
                          }}
                        />
                        {color}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub Categories */}
              {allSubCategories.length > 1 && (
                <div className="mb-6">
                  <h4 className="font-medium text-foreground mb-3">Style</h4>
                  <div className="space-y-2">
                    {allSubCategories.map(subCat => (
                      <div key={subCat} className="flex items-center space-x-2">
                        <Checkbox
                          id={`subcat-${subCat}`}
                          checked={selectedSubCategories.includes(subCat)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedSubCategories([...selectedSubCategories, subCat]);
                            } else {
                              setSelectedSubCategories(selectedSubCategories.filter(s => s !== subCat));
                            }
                          }}
                        />
                        <label htmlFor={`subcat-${subCat}`} className="text-sm text-foreground cursor-pointer capitalize">
                          {subCat}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Clear Filters */}
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setPriceRange([0, 10000]);
                  setSelectedSizes([]);
                  setSelectedColors([]);
                  setSelectedSubCategories([]);
                }}
              >
                Clear All Filters
              </Button>
            </Card>
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Controls */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <span className="text-sm text-muted-foreground">
                  {filteredProducts.length} products found
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="discount">Best Discount</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex border border-border rounded-lg">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`
              ${viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' 
                : 'space-y-4'
              }
            `}>
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {filteredProducts.length >= 20 && (
              <div className="text-center mt-12">
                <Button className="btn-secondary px-8 py-3">
                  Load More Products
                  <SortAsc className="ml-2 w-4 h-4" />
                </Button>
              </div>
            )}

            {/* No Products Found */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">😔</div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search criteria</p>
                <Button 
                  onClick={() => {
                    setPriceRange([0, 10000]);
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setSelectedSubCategories([]);
                  }}
                  className="btn-primary"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
