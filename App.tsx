import React, { useState, useEffect } from 'react';
import { Product, CartItem, ViewState, COD_FEE, FORMSPREE_LINK, FREE_DELIVERY_THRESHOLD } from './types';
import { INITIAL_PRODUCTS, DATA_VERSION } from './constants';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductList } from './components/ProductList';
import { ProductDetails } from './components/ProductDetails';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { AdminPanel } from './components/AdminPanel';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Load Data
  useEffect(() => {
    try {
      const storedVersion = localStorage.getItem('thriftRizzVersion');
      const storedProductsStr = localStorage.getItem('thriftRizzProducts');
      
      let shouldReset = false;
      if (!storedVersion || Number(storedVersion) !== DATA_VERSION) {
          console.log("New deployment detected. Refreshing cache.");
          shouldReset = true;
          localStorage.setItem('thriftRizzVersion', DATA_VERSION.toString());
      }

      if (shouldReset) {
          setProducts(INITIAL_PRODUCTS);
          localStorage.setItem('thriftRizzProducts', JSON.stringify(INITIAL_PRODUCTS));
      } else if (storedProductsStr) {
          setProducts(JSON.parse(storedProductsStr));
      } else {
          setProducts(INITIAL_PRODUCTS);
          localStorage.setItem('thriftRizzProducts', JSON.stringify(INITIAL_PRODUCTS));
          localStorage.setItem('thriftRizzVersion', DATA_VERSION.toString());
      }

      const storedCart = localStorage.getItem('thriftRizzCart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Error loading data", error);
      setProducts(INITIAL_PRODUCTS);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('thriftRizzCart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        alert("This unique item is already in your cart!");
        return prev;
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('PRODUCT_DETAILS');
    window.scrollTo(0,0);
  };

  const handleNavigate = (target: ViewState) => {
    setView(target);
    window.scrollTo(0,0);
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => {
        const updated = [newProduct, ...prev];
        try {
            localStorage.setItem('thriftRizzProducts', JSON.stringify(updated));
            alert("Product Created! (Don't forget to Download & Deploy)");
        } catch (e) {
            alert("Product visible in this session! (Storage full - Download constants.ts now to save)");
        }
        return updated;
    });
  };

  const handleEditProduct = (updatedProduct: Product) => {
    setProducts(prev => {
        const updated = prev.map(p => p.id === updatedProduct.id ? updatedProduct : p);
        try {
            localStorage.setItem('thriftRizzProducts', JSON.stringify(updated));
            alert("Product Updated!");
        } catch (e) {
             alert("Update visible in session! (Storage full - Download constants.ts now)");
        }
        return updated;
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
        setProducts(prev => {
            const updated = prev.filter(p => p.id !== id);
            try {
                localStorage.setItem('thriftRizzProducts', JSON.stringify(updated));
            } catch (e) {
                console.error("Error saving after delete", e);
            }
            return updated;
        });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans">
      {/* Top Bar */}
      <div className="bg-emerald-500 text-black text-center py-1 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
        PAKISTAN'S PREMIUM STREETWEAR SOURCE
      </div>

      <Navbar 
        cartCount={cart.length} 
        onNavigate={handleNavigate}
      />
      
      <main className="flex-grow">
        {view === 'HOME' && (
          <>
            <Hero 
                onShopNow={() => {
                    const el = document.getElementById('shop-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                }} 
                onViewReviews={() => {
                    setView('REVIEWS');
                    window.scrollTo(0,0);
                }}
            />
            <div id="shop-section" className="py-20 px-4 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                 <h2 className="display-font text-5xl md:text-7xl mb-4 text-white uppercase italic">Latest Arrivals</h2>
                 <div className="w-24 h-1 bg-emerald-500 mx-auto"></div>
              </div>
              <ProductList 
                products={products} 
                onProductClick={handleProductClick} 
                onAddToCart={addToCart}
              />
            </div>
          </>
        )}

        {view === 'PRODUCT_DETAILS' && selectedProduct && (
          <ProductDetails 
            product={selectedProduct} 
            onAddToCart={addToCart} 
            onBack={() => setView('HOME')}
          />
        )}

        {view === 'CART' && (
          <Cart 
            items={cart} 
            onRemove={removeFromCart} 
            onCheckout={() => setView('CHECKOUT')}
            onContinueShopping={() => setView('HOME')}
          />
        )}

        {view === 'CHECKOUT' && (
          <Checkout 
            cart={cart} 
            codFee={COD_FEE} 
            formspreeLink={FORMSPREE_LINK}
            onBack={() => setView('CART')}
            onOrderSuccess={() => {
                setCart([]);
                localStorage.removeItem('thriftRizzCart');
                setView('HOME');
            }}
          />
        )}

        {view === 'REVIEWS' && (
            <Reviews />
        )}

        {view === 'ADMIN' && (
          <AdminPanel 
            products={products}
            onAddProduct={handleAddProduct} 
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onExit={() => setView('HOME')} 
          />
        )}
      </main>

      <Footer 
        onAdminClick={() => setView('ADMIN')} 
      />
    </div>
  );
}

export default App;