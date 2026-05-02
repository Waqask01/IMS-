import React, { useState } from 'react';
import { Package, AlertTriangle, DollarSign, Plus, Trash2, ChevronUp, ChevronDown, CheckCircle2, RotateCcw, Bot, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, DashboardStats } from './types';

// --- Dashboard Cards Component ---
const DashboardCards: React.FC<{ stats: DashboardStats }> = ({ stats }) => {
  const cardData = [
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Low Stock Alerts', value: stats.lowStockAlerts, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Total Inventory Value', value: `$${stats.totalValue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cardData.map((card, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="glass-card p-6 flex items-center space-x-4"
          id={`stat-card-${idx}`}
        >
          <div className={`${card.bg} p-3 rounded-lg`}>
            <card.icon className={`${card.color} w-6 h-6`} />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">{card.label}</p>
            <h3 className="text-2xl font-bold text-gray-900">{card.value}</h3>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// --- Add Product Form Component ---
const AddProductForm: React.FC<{ onAdd: (p: Omit<Product, 'id'>) => void }> = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: 0,
    minStock: 0,
    price: 0,
    lastSoldQuantity: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category) return;
    onAdd(formData);
    setFormData({ name: '', category: '', quantity: 0, minStock: 0, price: 0, lastSoldQuantity: 0 });
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 mb-8" id="add-product-form">
      <div className="flex items-center space-x-2 mb-6">
        <div className="bg-blue-600 p-1.5 rounded-md">
          <Plus className="text-white w-4 h-4" />
        </div>
        <h2 className="text-lg font-bold">Add New Product</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Product Name</label>
          <input
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Wireless Mouse"
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Category</label>
          <select
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.category}
            onChange={e => setFormData({ ...formData, category: e.target.value })}
            required
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Furniture">Furniture</option>
            <option value="Office Supplies">Office Supplies</option>
            <option value="Perishables">Perishables</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Price ($)</label>
          <input
            type="number"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.price}
            onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
            min="0"
            step="0.01"
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Current Quantity</label>
          <input
            type="number"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.quantity}
            onChange={e => setFormData({ ...formData, quantity: Number(e.target.value) })}
            min="0"
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Min Stock Threshold</label>
          <input
            type="number"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.minStock}
            onChange={e => setFormData({ ...formData, minStock: Number(e.target.value) })}
            min="0"
            required
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-semibold text-gray-500 uppercase">Last Sold Qty</label>
          <input
            type="number"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.lastSoldQuantity}
            onChange={e => setFormData({ ...formData, lastSoldQuantity: Number(e.target.value) })}
            min="0"
            required
          />
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center space-x-2"
          id="submit-product"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>
    </form>
  );
};

// --- Inventory Table Component ---
const InventoryTable: React.FC<{
  products: Product[];
  onDelete: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onReorder: (id: string, qty: number) => void;
}> = ({ products, onDelete, onUpdateQty, onReorder }) => {

  const calculateReorder = (p: Product) => {
    if (p.quantity <= p.minStock) {
      const suggested = Math.max((p.minStock * 2) - p.quantity, p.lastSoldQuantity);
      return suggested;
    }
    return null;
  };

  return (
    <div className="glass-card overflow-hidden" id="inventory-table-container">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Product</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Quantity</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Min Stock</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Suggestion</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <AnimatePresence initial={false}>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400 font-medium">
                    No products in inventory. Add one above to get started.
                  </td>
                </tr>
              ) : (
                products.map((product) => {
                  const reorderQty = calculateReorder(product);
                  const isLowStock = product.quantity <= product.minStock;

                  return (
                    <motion.tr
                      key={product.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="hover:bg-gray-50/50 transition-colors"
                      id={`row-${product.id}`}
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-400 font-medium">${product.price.toFixed(2)} / unit</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center space-x-3">
                          <button
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="p-1 hover:bg-gray-200 rounded-md text-gray-500 transition-colors"
                            disabled={product.quantity <= 0}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          <span className={`font-mono font-bold text-lg min-w-[2ch] text-center ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                            {product.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="p-1 hover:bg-gray-200 rounded-md text-gray-500 transition-colors"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-medium">
                        {product.minStock}
                      </td>
                      <td className="px-6 py-4">
                        <div className={`flex items-center space-x-1.5 ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
                          {isLowStock ? (
                            <AlertTriangle className="w-4 h-4" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4" />
                          )}
                          <span className="text-sm font-bold uppercase tracking-tight">
                            {isLowStock ? 'Low Stock' : 'In Stock'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {reorderQty !== null ? (
                          <div className="flex flex-col space-y-2">
                            <div className="flex items-center space-x-1.5 text-blue-600">
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span className="font-semibold text-sm">Agent: Reorder {reorderQty}</span>
                            </div>
                            <span className="text-[10px] text-gray-400 leading-tight">Predicted from velocity & min-stock</span>
                            <button 
                              onClick={() => onReorder(product.id, reorderQty)}
                              className="text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-2 py-1.5 rounded-md font-medium transition-colors self-start border border-blue-200 flex items-center space-x-1"
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              <span>1-Click Resolve</span>
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">No action needed</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => onDelete(product.id)}
                          className="text-gray-400 hover:text-red-600 p-2 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- Inventory Agent Component ---
const InventoryAgent: React.FC<{ products: Product[], onReorder: (id: string, qty: number) => void }> = ({ products, onReorder }) => {
  const lowStockProducts = products.filter(p => p.quantity <= p.minStock);
  const hasLowStock = lowStockProducts.length > 0;
  const [isOpen, setIsOpen] = useState(false);

  if (!hasLowStock) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-white rounded-2xl shadow-2xl border border-blue-100 p-4 mb-4 w-80 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-2">
              <div className="flex items-center space-x-2">
                <div className="bg-blue-600 p-1.5 rounded-full">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">Agent Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              I noticed {lowStockProducts.length} product(s) running low. Would you like me to instantly resolve these to prevent stockouts?
            </p>

            <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
              {lowStockProducts.map(p => {
                const suggested = Math.max((p.minStock * 2) - p.quantity, p.lastSoldQuantity);
                return (
                  <div key={p.id} className="bg-gray-50 p-2.5 rounded-lg text-sm border border-gray-100">
                    <div className="font-semibold text-gray-900 truncate">{p.name}</div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-red-600 font-medium text-xs">Qty: {p.quantity}</span>
                      <button 
                        onClick={() => onReorder(p.id, suggested)}
                        className="bg-blue-600 text-white text-xs px-2.5 py-1 rounded-md font-medium hover:bg-blue-700 transition-colors"
                      >
                        Approve ({suggested})
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center relative hover:bg-blue-700 transition-colors"
      >
        <Bot className="w-6 h-6" />
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Intel i9-13900K', category: 'Electronics', quantity: 5, minStock: 10, price: 589, lastSoldQuantity: 12 },
    { id: '2', name: 'Ergonomic Desk Chair', category: 'Furniture', quantity: 15, minStock: 5, price: 299, lastSoldQuantity: 8 },
    { id: '3', name: 'Mechanical Keyboard', category: 'Electronics', quantity: 2, minStock: 8, price: 159, lastSoldQuantity: 15 },
  ]);

  const stats: DashboardStats = {
    totalProducts: products.length,
    lowStockAlerts: products.filter(p => p.quantity <= p.minStock).length,
    totalValue: products.reduce((acc, p) => acc + (p.price * p.quantity), 0),
  };

  const addProduct = (p: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...p,
      id: Math.random().toString(36).substr(2, 9)
    };
    setProducts([...products, newProduct]);
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        return { ...p, quantity: Math.max(0, p.quantity + delta) };
      }
      return p;
    }));
  };

  const handleReorder = (id: string, qty: number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        return { ...p, quantity: p.quantity + qty };
      }
      return p;
    }));
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">StockMaster Pro</h1>
          <p className="mt-1 text-gray-500 font-medium">Hackathon Inventory Management System</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-400 font-medium bg-white px-4 py-2 rounded-lg border border-gray-100 shadow-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span>Agent System Live</span>
        </div>
      </header>

      {/* Proactive Alert Banner */}
      <AnimatePresence>
        {products.filter(p => p.quantity === 0).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm"
          >
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-500 mr-3" />
              <p className="text-red-700 text-sm font-medium">
                <strong>Critical Alert:</strong> You have {products.filter(p => p.quantity === 0).length} items entirely out of stock! The Agent strongly recommends executing 1-Click resolves to prevent lost sales.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dashboard Stats */}
      <DashboardCards stats={stats} />

      {/* Form Section */}
      <AddProductForm onAdd={addProduct} />

      {/* Table Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Product Inventory</h2>
          <div className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            {products.length} Items Total
          </div>
        </div>
        <InventoryTable
          products={products}
          onDelete={deleteProduct}
          onUpdateQty={updateQuantity}
          onReorder={handleReorder}
        />
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-400 text-sm font-medium">
        Built for Hackathon 2026 • Real-time Inventory Logic Enabled
      </footer>

      {/* Floating Agent Component */}
      <InventoryAgent products={products} onReorder={handleReorder} />
    </div>
  );
}
