import { http, HttpResponse } from 'msw';
import { User, Product, Order } from '@/types/api';

// Mock data
const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'moderator',
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },
];

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Laptop',
    description: 'High-performance laptop for work and gaming',
    price: 999.99,
    category: 'Electronics',
    inStock: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Smartphone',
    description: 'Latest smartphone with advanced features',
    price: 699.99,
    category: 'Electronics',
    inStock: true,
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
  {
    id: '3',
    name: 'Headphones',
    description: 'Wireless noise-cancelling headphones',
    price: 199.99,
    category: 'Audio',
    inStock: false,
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },
];

const mockOrders: Order[] = [
  {
    id: '1',
    userId: '1',
    products: [
      { productId: '1', quantity: 1, price: 999.99 },
      { productId: '2', quantity: 1, price: 699.99 },
    ],
    total: 1699.98,
    status: 'delivered',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    userId: '2',
    products: [
      { productId: '3', quantity: 2, price: 199.99 },
    ],
    total: 399.98,
    status: 'processing',
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
];

export const handlers = [
  // Test endpoint to verify MSW is working
  http.get('/api/test', () => {
    return HttpResponse.json({
      message: 'MSW is working!',
      success: true,
    });
  }),

  // Users API
  http.get('/api/users', () => {
    return HttpResponse.json({
      data: mockUsers,
      pagination: {
        page: 1,
        limit: 10,
        total: mockUsers.length,
        totalPages: 1,
      },
      message: 'Users retrieved successfully',
      success: true,
    });
  }),

  http.get('/api/users/:id', ({ params }) => {
    const user = mockUsers.find(u => u.id === params.id);
    if (!user) {
      return HttpResponse.json(
        { message: 'User not found', success: false },
        { status: 404 }
      );
    }
    return HttpResponse.json({
      data: user,
      message: 'User retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/users', async ({ request }) => {
    const body = await request.json() as User | any;
    const newUser: User = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockUsers.push(newUser);
    return HttpResponse.json({
      data: newUser,
      message: 'User created successfully',
      success: true,
    });
  }),

  http.put('/api/users/:id', async ({ params, request }) => {
    const body = await request.json() as User | any;
    const userIndex = mockUsers.findIndex(u => u.id === params.id);
    if (userIndex === -1) {
      return HttpResponse.json(
        { message: 'User not found', success: false },
        { status: 404 }
      );
    }
    mockUsers[userIndex] = {
      ...mockUsers[userIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };
    return HttpResponse.json({
      data: mockUsers[userIndex],
      message: 'User updated successfully',
      success: true,
    });
  }),

  http.delete('/api/users/:id', ({ params }) => {
    const userIndex = mockUsers.findIndex(u => u.id === params.id);
    if (userIndex === -1) {
      return HttpResponse.json(
        { message: 'User not found', success: false },
        { status: 404 }
      );
    }
    mockUsers.splice(userIndex, 1);
    return HttpResponse.json({
      data: { deleted: true },
      message: 'User deleted successfully',
      success: true,
    });
  }),

  // Products API
  http.get('/api/products', () => {
    return HttpResponse.json({
      data: mockProducts,
      pagination: {
        page: 1,
        limit: 10,
        total: mockProducts.length,
        totalPages: 1,
      },
      message: 'Products retrieved successfully',
      success: true,
    });
  }),

  http.get('/api/products/:id', ({ params }) => {
    const product = mockProducts.find(p => p.id === params.id);
    if (!product) {
      return HttpResponse.json(
        { message: 'Product not found', success: false },
        { status: 404 }
      );
    }
    return HttpResponse.json({
      data: product,
      message: 'Product retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/products', async ({ request }) => {
    const body = await request.json() as Product | any;
    const newProduct: Product = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockProducts.push(newProduct);
    return HttpResponse.json({
      data: newProduct,
      message: 'Product created successfully',
      success: true,
    });
  }),

  http.put('/api/products/:id', async ({ params, request }) => {
    const body = await request.json() as Product | any;
    const productIndex = mockProducts.findIndex(p => p.id === params.id);
    if (productIndex === -1) {
      return HttpResponse.json(
        { message: 'Product not found', success: false },
        { status: 404 }
      );
    }
    mockProducts[productIndex] = {
      ...mockProducts[productIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };
    return HttpResponse.json({
      data: mockProducts[productIndex],
      message: 'Product updated successfully',
      success: true,
    });
  }),

  http.delete('/api/products/:id', ({ params }) => {
    const productIndex = mockProducts.findIndex(p => p.id === params.id);
    if (productIndex === -1) {
      return HttpResponse.json(
        { message: 'Product not found', success: false },
        { status: 404 }
      );
    }
    mockProducts.splice(productIndex, 1);
    return HttpResponse.json({
      data: { deleted: true },
      message: 'Product deleted successfully',
      success: true,
    });
  }),

  // Orders API
  http.get('/api/orders', () => {
    return HttpResponse.json({
      data: mockOrders,
      pagination: {
        page: 1,
        limit: 10,
        total: mockOrders.length,
        totalPages: 1,
      },
      message: 'Orders retrieved successfully',
      success: true,
    });
  }),

  http.get('/api/orders/:id', ({ params }) => {
    const order = mockOrders.find(o => o.id === params.id);
    if (!order) {
      return HttpResponse.json(
        { message: 'Order not found', success: false },
        { status: 404 }
      );
    }
    return HttpResponse.json({
      data: order,
      message: 'Order retrieved successfully',
      success: true,
    });
  }),

  http.post('/api/orders', async ({ request }) => {
    const body = await request.json() as Order | any;
    const newOrder: Order = {
      id: Date.now().toString(),
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockOrders.push(newOrder);
    return HttpResponse.json({
      data: newOrder,
      message: 'Order created successfully',
      success: true,
    });
  }),

  http.put('/api/orders/:id', async ({ params, request }) => {
    const body = await request.json() as Order | any;
    const orderIndex = mockOrders.findIndex(o => o.id === params.id);
    if (orderIndex === -1) {
      return HttpResponse.json(
        { message: 'Order not found', success: false },
        { status: 404 }
      );
    }
    mockOrders[orderIndex] = {
      ...mockOrders[orderIndex],
      ...body,
      updatedAt: new Date().toISOString(),
    };
    return HttpResponse.json({
      data: mockOrders[orderIndex],
      message: 'Order updated successfully',
      success: true,
    });
  }),

  http.delete('/api/orders/:id', ({ params }) => {
    const orderIndex = mockOrders.findIndex(o => o.id === params.id);
    if (orderIndex === -1) {
      return HttpResponse.json(
        { message: 'Order not found', success: false },
        { status: 404 }
      );
    }
    mockOrders.splice(orderIndex, 1);
    return HttpResponse.json({
      data: { deleted: true },
      message: 'Order deleted successfully',
      success: true,
    });
  }),
]; 