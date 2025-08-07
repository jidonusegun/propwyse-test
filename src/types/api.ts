// API Types based on typical REST API structure

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  userId: string;
  products: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message: string;
  success: boolean;
}

// API Endpoints
export interface ApiEndpoints {
  // Users
  'GET /api/users': PaginatedResponse<User>;
  'GET /api/users/:id': ApiResponse<User>;
  'POST /api/users': ApiResponse<User>;
  'PUT /api/users/:id': ApiResponse<User>;
  'DELETE /api/users/:id': ApiResponse<{ deleted: boolean }>;

  // Products
  'GET /api/products': PaginatedResponse<Product>;
  'GET /api/products/:id': ApiResponse<Product>;
  'POST /api/products': ApiResponse<Product>;
  'PUT /api/products/:id': ApiResponse<Product>;
  'DELETE /api/products/:id': ApiResponse<{ deleted: boolean }>;

  // Orders
  'GET /api/orders': PaginatedResponse<Order>;
  'GET /api/orders/:id': ApiResponse<Order>;
  'POST /api/orders': ApiResponse<Order>;
  'PUT /api/orders/:id': ApiResponse<Order>;
  'DELETE /api/orders/:id': ApiResponse<{ deleted: boolean }>;
} 