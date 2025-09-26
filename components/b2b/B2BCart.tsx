import React, { useMemo } from 'react';
import type { CartItem } from './B2BPortal';

interface B2BCartProps {
    cart: CartItem[];
    onUpdateCart: (updatedCart: CartItem[]) => void;
    onPlaceOrder: () => void;
}

const B2BCart: React.FC<B2BCartProps> = ({ cart, onUpdateCart, onPlaceOrder }) => {
    const handleQuantityChange = (productId: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            onUpdateCart(cart.filter(item => item.product.id !== productId));
        } else {
            onUpdateCart(cart.map(item =>
                item.product.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            ));
        }
    };

    const subtotal = useMemo(() => {
        return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    }, [cart]);

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800 p-4 border-b border-slate-200">Sipariş Sepeti</h2>
            <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
                {cart.length === 0 ? (
                    <p className="text-center text-slate-500 text-sm py-8">Sepetiniz boş.</p>
                ) : (
                    cart.map(item => (
                        <div key={item.product.id} className="flex items-center gap-3">
                            <div className="flex-grow">
                                <p className="text-sm font-semibold text-slate-700">{item.product.name}</p>
                                <p className="text-xs text-slate-500">₺{item.product.price.toFixed(2)}</p>
                            </div>
                            <div className="flex items-center">
                                <button onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)} className="w-6 h-6 bg-slate-200 rounded-l hover:bg-slate-300 text-sm">-</button>
                                <span className="w-8 h-6 text-center bg-white border-y border-slate-200 text-sm">{item.quantity}</span>
                                <button onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)} className="w-6 h-6 bg-slate-200 rounded-r hover:bg-slate-300 text-sm">+</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            {cart.length > 0 && (
                <div className="p-4 bg-slate-50/70 border-t border-slate-200 rounded-b-xl">
                    <div className="flex justify-between items-center text-md font-bold mb-4">
                        <span className="text-slate-600">Ara Toplam:</span>
                        <span className="text-slate-800">₺{subtotal.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={onPlaceOrder}
                        className="w-full bg-emerald-600 text-white font-bold py-3 px-4 rounded-md hover:bg-emerald-700 transition-all duration-150 shadow-md hover:shadow-lg"
                    >
                        Siparişi Oluştur
                    </button>
                </div>
            )}
        </div>
    );
};

export default B2BCart;