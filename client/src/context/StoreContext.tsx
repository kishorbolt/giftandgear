'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CartItem, Product, ProductVariant } from '@/types/product';
import { PRODUCTS } from '@/data/catalogue';
import { calculateDeliveryCharge } from '@/lib/business';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  cartSubtotal: number;
  deliveryCharge: number;
  cartTotal: number;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isHamperOpen: boolean;
  isGiftFinderOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsHamperOpen: (open: boolean) => void;
  setIsGiftFinderOpen: (open: boolean) => void;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productSlug: string, colorSlug: string) => void;
  updateCartQuantity: (productSlug: string, colorSlug: string, quantity: number) => void;
  changeCartVariant: (productSlug: string, oldColorSlug: string, newVariant: ProductVariant) => void;
  clearCart: () => void;
  toggleWishlist: (productSlug: string, productName?: string) => void;
  isWishlisted: (productSlug: string) => boolean;
  showToast: (message: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'gift_and_gear_cart_v2';
const WISHLIST_STORAGE_KEY = 'gift_and_gear_wishlist_v2';

function syncCartWithCatalogue(items: CartItem[]): CartItem[] {
  return items.reduce<CartItem[]>((acc, item) => {
    const product = PRODUCTS.find((p) => p.slug === item.productSlug);
    if (!product) return acc;

    const variant =
      product.variants.find((v) => v.colorSlug === item.colorSlug) ||
      product.variants.find((v) => v.available) ||
      product.variants[0];
    if (!variant || !variant.available) return acc;

    acc.push({
      ...item,
      productName: product.name,
      category: product.category,
      colorName: variant.colorName,
      colorSlug: variant.colorSlug,
      colorHex: variant.colorHex,
      imageUrl: variant.imageUrl,
      unitPrice: variant.price,
    });
    return acc;
  }, []);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isHamperOpen, setIsHamperOpen] = useState(false);
  const [isGiftFinderOpen, setIsGiftFinderOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedCart) setCart(syncCartWithCatalogue(JSON.parse(savedCart)));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {
      // Ignore malformed localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist, hydrated]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (
    product: Product,
    variant: ProductVariant,
    quantity = 1,
    openDrawer = false
  ) => {
    if (!variant.available) return;

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productSlug === product.slug && item.colorSlug === variant.colorSlug
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productSlug: product.slug,
          productName: product.name,
          category: product.category,
          colorName: variant.colorName,
          colorSlug: variant.colorSlug,
          colorHex: variant.colorHex,
          imageUrl: variant.imageUrl,
          unitPrice: variant.price,
          quantity,
        },
      ];
    });

    const colorLabel = variant.colorName !== 'Standard' ? ` (${variant.colorName})` : '';
    showToast(`Added ${product.name}${colorLabel} to bag`);
    if (openDrawer) setIsCartOpen(true);
  };

  const removeFromCart = (productSlug: string, colorSlug: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productSlug === productSlug && item.colorSlug === colorSlug))
    );
  };

  const updateCartQuantity = (productSlug: string, colorSlug: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productSlug, colorSlug);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productSlug === productSlug && item.colorSlug === colorSlug
          ? { ...item, quantity }
          : item
      )
    );
  };

  const changeCartVariant = (
    productSlug: string,
    oldColorSlug: string,
    newVariant: ProductVariant
  ) => {
    if (oldColorSlug === newVariant.colorSlug || !newVariant.available) return;

    setCart((prev) => {
      const current = prev.find(
        (item) => item.productSlug === productSlug && item.colorSlug === oldColorSlug
      );
      if (!current) return prev;

      const targetExists = prev.find(
        (item) => item.productSlug === productSlug && item.colorSlug === newVariant.colorSlug
      );

      if (targetExists) {
        return prev
          .filter((item) => !(item.productSlug === productSlug && item.colorSlug === oldColorSlug))
          .map((item) =>
            item.productSlug === productSlug && item.colorSlug === newVariant.colorSlug
              ? { ...item, quantity: item.quantity + current.quantity }
              : item
          );
      }

      return prev.map((item) =>
        item.productSlug === productSlug && item.colorSlug === oldColorSlug
          ? {
              ...item,
              colorName: newVariant.colorName,
              colorSlug: newVariant.colorSlug,
              colorHex: newVariant.colorHex,
              imageUrl: newVariant.imageUrl,
              unitPrice: newVariant.price,
            }
          : item
      );
    });
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productSlug: string, productName?: string) => {
    const exists = wishlist.includes(productSlug);
    setWishlist((prev) =>
      prev.includes(productSlug)
        ? prev.filter((slug) => slug !== productSlug)
        : [...prev, productSlug]
    );
    if (exists) {
      showToast(productName ? `Removed ${productName} from wishlist` : 'Removed from wishlist');
    } else {
      showToast(productName ? `Saved ${productName} to wishlist` : 'Saved to wishlist');
    }
  };

  const isWishlisted = (productSlug: string) => wishlist.includes(productSlug);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const deliveryCharge = useMemo(() => calculateDeliveryCharge(cartSubtotal), [cartSubtotal]);
  const cartTotal = cartSubtotal + deliveryCharge;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartSubtotal,
        deliveryCharge,
        cartTotal,
        isCartOpen,
        isWishlistOpen,
        isHamperOpen,
        isGiftFinderOpen,
        setIsCartOpen,
        setIsWishlistOpen,
        setIsHamperOpen,
        setIsGiftFinderOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        changeCartVariant,
        clearCart,
        toggleWishlist,
        isWishlisted,
        showToast,
      }}
    >
      {children}

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-neutral-950 px-5 py-3 text-sm font-medium text-white shadow-xl md:bottom-6"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
