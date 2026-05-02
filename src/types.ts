export interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  price: number;
  lastSoldQuantity: number;
}

export interface DashboardStats {
  totalProducts: number;
  lowStockAlerts: number;
  totalValue: number;
}
