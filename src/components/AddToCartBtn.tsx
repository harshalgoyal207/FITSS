"use client";

import React from 'react';
import { Plus, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Props {
  product: {
    id: number | string;
    title: string;
    color: string;
    price: number;
    image: string;
  };
  className?: string;
  isIconOnly?: boolean;
}

export default function AddToCartBtn({ product, className, isIconOnly = true }: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = React.useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button onClick={handleAdd} className={className} aria-label="Add to cart">
      {added ? <Check size={isIconOnly ? 16 : 18} /> : (isIconOnly ? <Plus size={16} /> : <span>ADD TO CART</span>)}
    </button>
  );
}
