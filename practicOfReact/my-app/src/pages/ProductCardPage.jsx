import React from 'react';
import ProductCard from '../components/ProductCard';

export default function ProductCardPage() {
  // If ProductCard expects props, update this page later to pass sample data.
  return (
    <div className="page product-card-page">
      <h2>Product Card</h2>
      <ProductCard />
    </div>
  );
}
