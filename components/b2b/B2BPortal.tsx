import React, { useState, useMemo } from 'react';
// FIX: Changed 'import type' to a standard 'import' to allow OrderStatus enum to be used as a value.
import { Product, Bayi, Order, OrderStatus, ProductStatus } from '../../types';
import B2BLogin from './B2BLogin';
import B2BHeader from './B2BHeader';
import B2BProductCard from './B2BProductCard';
import B2BCart from './B2BCart';

interface B2BPortalProps {
    toggleView: () => void;
    products: Product[];
    bayiler: Bayi[];
    onPlaceOrder: (order: Order) => void;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

const B2BPortal: React.FC<B2BPortalProps> = ({ toggleView, products, bayiler, onPlaceOrder }) => {
    const [loggedInBayi, setLoggedInBayi] = useState<Bayi | null>(null);
    const [cart, setCart] = useState<CartItem[]>([]);

    const handleLogin = (bayi: Bayi) => {
        setLoggedInBayi(bayi);
    };

    const handleLogout = () => {
        setLoggedInBayi(null);
        setCart([]);
    };

    const handleAddToCart = (product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.product.id === product.id);
            if (existingItem) {
                return prevCart.map(item => 
                    item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { product, quantity: 1 }];
        });
    };

    const handleUpdateCart = (updatedCart: CartItem[]) => {
        setCart(updatedCart);
    };

    const handlePlaceOrder = () => {
        if (!loggedInBayi || cart.length === 0) return;

        const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

        const newOrder: Order = {
            id: `B2B-${Date.now()}`,
            customerName: loggedInBayi.contactPerson,
            customerEmail: loggedInBayi.email,
            bayiId: loggedInBayi.id,
            date: new Date().toISOString().split('T')[0],
            total: subtotal, // Assuming no discounts for now
            status: OrderStatus.Pending,
            items: cart.map(item => ({
                id: item.product.id,
                name: item.product.name,
                quantity: item.quantity,
                price: item.product.price,
            })),
            shippingAddress: `${loggedInBayi.adres.line1}, ${loggedInBayi.adres.district}/${loggedInBayi.adres.city}`,
            createdBy: 'B2B Portal',
        };
        
        onPlaceOrder(newOrder);
        alert('Siparişiniz başarıyla alındı!');
        setCart([]);
    };

    if (!loggedInBayi) {
        return <B2BLogin bayiler={bayiler} onLogin={handleLogin} />;
    }

    return (
        <div className="bg-slate-100 min-h-screen">
            <B2BHeader bayi={loggedInBayi} toggleView={toggleView} onLogout={handleLogout} />
            <main className="p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
                    {/* Product Listing */}
                    <div className="lg:col-span-3">
                        <h1 className="text-2xl font-bold text-slate-800 mb-6">Ürün Kataloğu</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {products
                                .filter(p => p.status === ProductStatus.Active)
                                .map(product => (
                                    <B2BProductCard 
                                        key={product.id}
                                        product={product}
                                        onAddToCart={() => handleAddToCart(product)}
                                        cart={cart}
                                    />
                                ))
                            }
                        </div>
                    </div>

                    {/* Shopping Cart */}
                    <div className="lg:col-span-1 sticky top-24">
                       <B2BCart 
                            cart={cart}
                            onUpdateCart={handleUpdateCart}
                            onPlaceOrder={handlePlaceOrder}
                       />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default B2BPortal;