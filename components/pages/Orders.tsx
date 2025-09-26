import React, { useState, Fragment } from 'react';
import { Order, OrderStatus, Product, StockMovement, StockMovementType, Notification } from '../../types';
import AddOrderModal from '../common/AddOrderModal';
import { SparklesIcon, UserCircleIcon } from '../common/Icons';

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.Shipped: return 'bg-sky-100 text-sky-700';
        case OrderStatus.Processing: return 'bg-amber-100 text-amber-700';
        case OrderStatus.Delivered: return 'bg-emerald-100 text-emerald-700';
        case OrderStatus.Cancelled: return 'bg-red-100 text-red-700';
        default: return 'bg-slate-200 text-slate-600';
    }
};

const OrderRow: React.FC<{ order: Order, onStatusChange: (orderId: string, newStatus: OrderStatus) => void }> = ({ order, onStatusChange }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    
    return (
        <Fragment>
            <tr 
                className="border-b border-slate-200/80 hover:bg-slate-50 cursor-pointer transition-colors duration-150"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <td className="px-6 py-4 font-medium text-slate-900">{order.id}</td>
                <td className="px-6 py-4">{order.customerName}</td>
                <td className="px-6 py-4 text-slate-500">{order.date}</td>
                <td className="px-6 py-4 font-semibold">₺{order.total.toFixed(2)}</td>
                <td className="px-6 py-4">
                     <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                    </span>
                </td>
                <td className="px-6 py-4 text-center">
                    <span className="text-slate-400 transition-transform duration-300 ease-in-out" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', display: 'inline-block' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
                    </span>
                </td>
            </tr>
            {isExpanded && (
                <tr className="bg-slate-50">
                    <td colSpan={6} className="p-0">
                        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up">
                            <div>
                                <h4 className="font-bold text-sky-700 mb-2">Sipariş İçeriği</h4>
                                <ul className="text-sm space-y-1">
                                    {order.items.map(item => (
                                        <li key={item.id} className="flex justify-between">
                                            <span className="text-slate-700">{item.name} x {item.quantity}</span>
                                            <span className="text-slate-500">₺{(item.price * item.quantity).toFixed(2)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-sky-700 mb-2">Teslimat Bilgileri</h4>
                                <p className="text-sm font-semibold text-slate-800">{order.customerName}</p>
                                <p className="text-sm text-slate-500">{order.customerEmail}</p>
                                <p className="text-sm text-slate-500">{order.shippingAddress}</p>
                            </div>
                             <div>
                                <h4 className="font-bold text-sky-700 mb-2">Sipariş Detayları</h4>
                                 {order.createdBy && (
                                     <div className="flex items-center gap-2 text-sm text-slate-600">
                                         {order.createdBy === 'Satış Asistanı' ? 
                                             <SparklesIcon className="w-5 h-5 text-amber-500" /> : 
                                             <UserCircleIcon className="w-5 h-5 text-slate-500" />
                                         }
                                         <span>Oluşturan: <span className="font-semibold text-slate-800">{order.createdBy}</span></span>
                                     </div>
                                 )}
                                  <div className="mt-2">
                                     <label className="text-xs text-slate-500">Durumu Değiştir</label>
                                     <select
                                        value={order.status}
                                        onChange={(e) => onStatusChange(order.id, e.target.value as OrderStatus)}
                                        className={`text-xs font-semibold rounded-lg block w-full p-1.5 focus:ring-sky-500 focus:border-sky-500 border-slate-300 ${getStatusColor(order.status)}`}
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {Object.values(OrderStatus).map(status => (
                                            <option key={status} value={status} className="bg-white text-slate-800">{status}</option>
                                        ))}
                                    </select>
                                 </div>
                            </div>
                        </div>
                    </td>
                </tr>
            )}
        </Fragment>
    );
};

interface OrdersProps {
    orders: Order[];
    setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    setStockMovements: React.Dispatch<React.SetStateAction<StockMovement[]>>;
    setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

const Orders: React.FC<OrdersProps> = ({ orders, setOrders, products, setProducts, setStockMovements, setNotifications }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
        setOrders(prevOrders =>
            prevOrders.map(order =>
                order.id === orderId ? { ...order, status: newStatus } : order
            )
        );
    };

    const handleAddOrder = (newOrder: Order) => {
        // 1. Add the new order
        setOrders(prevOrders => [newOrder, ...prevOrders]);

        // 2. Update stock levels and check for low stock
        const updatedProducts = products.map(p => {
            const orderItem = newOrder.items.find(item => item.id === p.id);
            if (orderItem) {
                const newStock = p.stock - orderItem.quantity;
                if (newStock < p.minStockLevel && p.stock >= p.minStockLevel) {
                    const newNotification: Notification = {
                        id: `notif-${p.id}-${Date.now()}`,
                        message: `"${p.name}" ürününde stok azaldı! Kalan: ${newStock}`,
                        read: false,
                        timestamp: new Date().toISOString(),
                    };
                    setNotifications(prev => [newNotification, ...prev]);
                }
                return { ...p, stock: newStock };
            }
            return p;
        });
        setProducts(updatedProducts);
        
        // 3. Create stock movement records for traceability
        const newMovements: StockMovement[] = newOrder.items.map(item => ({
            id: `SM-SALE-${newOrder.id}-${item.id}`,
            productId: item.id,
            date: new Date().toISOString().split('T')[0],
            type: StockMovementType.Out,
            quantity: item.quantity,
            reason: `Satış (Sipariş ID: #${newOrder.id})`,
            user: newOrder.createdBy || 'Sistem',
        }));
        setStockMovements(prev => [...newMovements, ...prev]);

        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div></div>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-sky-600 text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-sky-700 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
                >
                    + Yeni Sipariş
                </button>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-left text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-semibold">Sipariş ID</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Müşteri</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Tarih</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Tutar</th>
                                <th scope="col" className="px-6 py-3 font-semibold">Durum</th>
                                <th scope="col" className="px-6 py-3 font-semibold text-center w-20">Detay</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <OrderRow key={order.id} order={order} onStatusChange={handleStatusChange} />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {isModalOpen && <AddOrderModal 
                onClose={() => setIsModalOpen(false)} 
                onAddOrder={handleAddOrder} 
                products={products}
            />}
        </div>
    );
};

export default Orders;