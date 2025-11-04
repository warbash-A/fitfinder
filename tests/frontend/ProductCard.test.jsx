/**
 * ProductCard Component Tests
 * Tests for product card rendering and interactions
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { mockProducts } from '../fixtures/products';

// Mock ProductCard component (to be implemented)
const ProductCard = ({ product, onAddToCart, onAddToWishlist }) => {
  const [isInCart, setIsInCart] = React.useState(false);
  const [isInWishlist, setIsInWishlist] = React.useState(false);

  const handleAddToCart = () => {
    setIsInCart(true);
    onAddToCart?.(product);
  };

  const handleAddToWishlist = () => {
    setIsInWishlist(true);
    onAddToWishlist?.(product);
  };

  return (
    <div data-testid="product-card">
      <img src={product.imageUrl} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <span data-testid="price">${product.price.toFixed(2)}</span>
      <div data-testid="rating">
        Rating: {product.rating} ({product.reviewCount} reviews)
      </div>
      <div>
        {product.features.map(feature => (
          <span key={feature} data-testid="feature">{feature}</span>
        ))}
      </div>
      {!product.inStock && <span data-testid="out-of-stock">Out of Stock</span>}
      <button
        onClick={handleAddToCart}
        disabled={!product.inStock || isInCart}
        data-testid="add-to-cart"
      >
        {isInCart ? 'Added to Cart' : 'Add to Cart'}
      </button>
      <button
        onClick={handleAddToWishlist}
        disabled={isInWishlist}
        data-testid="add-to-wishlist"
      >
        {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
      </button>
    </div>
  );
};

describe('ProductCard Component', () => {
  const mockProduct = mockProducts[0];

  describe('Rendering', () => {
    it('should render product information correctly', () => {
      render(<ProductCard product={mockProduct} />);

      expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
      expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
      expect(screen.getByTestId('price')).toHaveTextContent(`$${mockProduct.price.toFixed(2)}`);
    });

    it('should display product image', () => {
      render(<ProductCard product={mockProduct} />);

      const image = screen.getByAltText(mockProduct.name);
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', mockProduct.imageUrl);
    });

    it('should display rating and review count', () => {
      render(<ProductCard product={mockProduct} />);

      const rating = screen.getByTestId('rating');
      expect(rating).toHaveTextContent(`${mockProduct.rating}`);
      expect(rating).toHaveTextContent(`${mockProduct.reviewCount}`);
    });

    it('should display product features', () => {
      render(<ProductCard product={mockProduct} />);

      const features = screen.getAllByTestId('feature');
      expect(features).toHaveLength(mockProduct.features.length);

      mockProduct.features.forEach(feature => {
        expect(screen.getByText(feature)).toBeInTheDocument();
      });
    });

    it('should show out-of-stock indicator when product is unavailable', () => {
      const outOfStockProduct = { ...mockProduct, inStock: false };
      render(<ProductCard product={outOfStockProduct} />);

      expect(screen.getByTestId('out-of-stock')).toBeInTheDocument();
    });

    it('should not show out-of-stock indicator when product is available', () => {
      render(<ProductCard product={mockProduct} />);

      expect(screen.queryByTestId('out-of-stock')).not.toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('should call onAddToCart when add to cart button is clicked', () => {
      const onAddToCart = jest.fn();
      render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);

      const addButton = screen.getByTestId('add-to-cart');
      fireEvent.click(addButton);

      expect(onAddToCart).toHaveBeenCalledWith(mockProduct);
      expect(onAddToCart).toHaveBeenCalledTimes(1);
    });

    it('should call onAddToWishlist when wishlist button is clicked', () => {
      const onAddToWishlist = jest.fn();
      render(<ProductCard product={mockProduct} onAddToWishlist={onAddToWishlist} />);

      const wishlistButton = screen.getByTestId('add-to-wishlist');
      fireEvent.click(wishlistButton);

      expect(onAddToWishlist).toHaveBeenCalledWith(mockProduct);
      expect(onAddToWishlist).toHaveBeenCalledTimes(1);
    });

    it('should disable add to cart button when product is out of stock', () => {
      const outOfStockProduct = { ...mockProduct, inStock: false };
      render(<ProductCard product={outOfStockProduct} />);

      const addButton = screen.getByTestId('add-to-cart');
      expect(addButton).toBeDisabled();
    });

    it('should update button text after adding to cart', () => {
      render(<ProductCard product={mockProduct} />);

      const addButton = screen.getByTestId('add-to-cart');
      expect(addButton).toHaveTextContent('Add to Cart');

      fireEvent.click(addButton);

      expect(addButton).toHaveTextContent('Added to Cart');
      expect(addButton).toBeDisabled();
    });

    it('should update button text after adding to wishlist', () => {
      render(<ProductCard product={mockProduct} />);

      const wishlistButton = screen.getByTestId('add-to-wishlist');
      expect(wishlistButton).toHaveTextContent('Add to Wishlist');

      fireEvent.click(wishlistButton);

      expect(wishlistButton).toHaveTextContent('In Wishlist');
      expect(wishlistButton).toBeDisabled();
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing optional callbacks', () => {
      render(<ProductCard product={mockProduct} />);

      const addButton = screen.getByTestId('add-to-cart');
      const wishlistButton = screen.getByTestId('add-to-wishlist');

      expect(() => {
        fireEvent.click(addButton);
        fireEvent.click(wishlistButton);
      }).not.toThrow();
    });

    it('should handle products with zero price', () => {
      const freeProduct = { ...mockProduct, price: 0 };
      render(<ProductCard product={freeProduct} />);

      expect(screen.getByTestId('price')).toHaveTextContent('$0.00');
    });

    it('should handle products with no reviews', () => {
      const noReviewsProduct = { ...mockProduct, reviewCount: 0, rating: 0 };
      render(<ProductCard product={noReviewsProduct} />);

      const rating = screen.getByTestId('rating');
      expect(rating).toHaveTextContent('0');
    });

    it('should handle products with no features', () => {
      const noFeaturesProduct = { ...mockProduct, features: [] };
      render(<ProductCard product={noFeaturesProduct} />);

      const features = screen.queryAllByTestId('feature');
      expect(features).toHaveLength(0);
    });
  });

  describe('Accessibility', () => {
    it('should have accessible button labels', () => {
      render(<ProductCard product={mockProduct} />);

      const addButton = screen.getByTestId('add-to-cart');
      const wishlistButton = screen.getByTestId('add-to-wishlist');

      expect(addButton).toHaveTextContent(/add to cart/i);
      expect(wishlistButton).toHaveTextContent(/add to wishlist/i);
    });

    it('should have alt text for product image', () => {
      render(<ProductCard product={mockProduct} />);

      const image = screen.getByAltText(mockProduct.name);
      expect(image).toBeInTheDocument();
    });
  });
});
