import React from 'react';
import type { Product } from '../../types';
import type { CartItem } from './B2BPortal';

interface B2BProductCardProps {
    product: Product;
    onAddToCart: () => void;
    cart: CartItem[];
}

const B2BProductCard: React.FC<B2BProductCardProps> = ({ product, onAddToCart, cart }) => {
    const isOutOfStock = product.stock <= 0;
    const itemInCart = cart.find(item => item.product.id === product.id);

    return (
        <div className={`bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${isOutOfStock ? 'animate-wobble' : ''}`}>
            <div className="p-4 flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-800 text-md">{product.name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${isOutOfStock ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {isOutOfStock ? 'Stok Dışı' : 'Stokta'}
                    </span>
                </div>
                <p className="text-xs text-slate-500 mb-4 h-10">{product.description}</p>
                <p className="text-xs text-slate-400">SKU: {product.sku} | Marka: {product.brand}</p>
            </div>
            <div className="p-4 bg-slate-50/70 rounded-b-xl border-t border-slate-200 flex justify-between items-center">
                <p className="text-xl font-bold text-sky-600">₺{product.price.toFixed(2)}</p>
                <button
                    onClick={onAddToCart}
                    disabled={isOutOfStock}
                    className={`font-semibold py-2 px-4 rounded-md transition-all duration-150 shadow-sm hover:shadow-md disabled:bg-slate-300 disabled:cursor-not-allowed ${
                        itemInCart
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-sky-600 text-white hover:bg-sky-700'
                    }`}
                >
                    {itemInCart ? `Sepete Eklendi (${itemInCart.quantity})` : 'Sepete Ekle'}
                </button>
            </div>
        </div>
    );
};

export default B2BProductCard;