# Propwyse API Dashboard

A comprehensive Next.js dashboard for managing users, products, and orders with a modern UI and mock API integration.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Mock API**: Uses Mock Service Worker (MSW) for realistic API simulation
- **Hydration Safe**: Properly structured to avoid SSR/CSR hydration mismatches
- **Real-time Data**: Live updates and interactive forms
- **Type Safety**: Full TypeScript support
- **Docker Ready**: Fully containerized with Docker Compose

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **MSW** - Mock Service Worker for API mocking
- **React 19** - Latest React features
- **Docker** - Containerization

## Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd propwyse-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   Navigate to [http://localhost:3000](http://localhost:3000)

3. **Test the Docker setup**
   ```bash
   chmod +x docker-test.sh
   ./docker-test.sh
   ```

## 🔧 Configuration

### MSW (Mock Service Worker)

The application uses MSW to simulate API responses. MSW is automatically enabled in development mode and can be enabled in Docker via environment variables.

**Environment Variables:**
- `NEXT_PUBLIC_API_MOCKING=enabled` - Enables MSW in production/Docker
- `NODE_ENV=production` - Production environment
- `NEXT_TELEMETRY_DISABLED=1` - Disables Next.js telemetry

**API Endpoints:**
- Users: `/api/users`
- Products: `/api/products`
- Orders: `/api/orders`
- Health: `/api/health`

## Docker Setup

### Quick Start

```bash
# Build and run
docker-compose up --build

# Run in background
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Docker Configuration

The application is configured with:

- **Multi-stage build** for optimized image size
- **Health checks** to ensure service availability
- **Production-ready** Next.js standalone output
- **MSW enabled** in Docker environment
- **Security** with non-root user

### Docker Files

- `Dockerfile` - Multi-stage build configuration
- `docker-compose.yml` - Service orchestration
- `docker-test.sh` - Automated testing script
- `.dockerignore` - Optimized build context

## Architecture

### Server/Client Component Structure

The application follows Next.js 13+ best practices with proper server/client component separation:

```
src/
├── app/                    # Server Components (Pages)
│   ├── page.tsx           # Dashboard page
│   ├── users/page.tsx     # Users page
│   ├── products/page.tsx  # Products page
│   ├── orders/page.tsx    # Orders page
│   └── api/health/        # Health check endpoint
├── components/             # Client Components
│   ├── DashboardClient.tsx
│   ├── UsersClient.tsx
│   ├── ProductsClient.tsx
│   ├── OrdersClient.tsx
│   ├── ClientOnly.tsx     # Hydration safety wrapper
│   ├── MSWInitializer.tsx # MSW setup
│   └── ErrorOverlayDisabler.tsx # Disable Next.js error popup
└── mocks/                 # API mocking
    ├── handlers.ts        # MSW request handlers
    ├── browser.ts         # MSW browser setup
    └── startMock.ts       # MSW initialization
```

### Hydration Safety

The application uses the `ClientOnly` component to prevent hydration mismatches:

```tsx
// Server Component
export default function Dashboard() {
  return <DashboardClient />;
}

// Client Component with ClientOnly wrapper
export default function DashboardClient() {
  return (
    <ClientOnly fallback={<SkeletonContent />}>
      {loading ? <SkeletonContent /> : <ActualContent />}
    </ClientOnly>
  );
}
```

## Key Features

### Dashboard
- Overview statistics (users, products, orders, revenue)
- Quick navigation to other sections
- Real-time data loading with skeleton states

### Users Management
- View all users in a table format
- Create new users with role selection
- Edit existing user information
- Delete users with confirmation

### Products Management
- Grid layout for product display
- Create new products with full details
- Edit product information
- Stock status indicators

### Orders Management
- List all orders with status tracking
- View order details and products
- Order status color coding
- Date tracking

## Troubleshooting

### Docker Issues

1. **Container won't start**
   ```bash
   docker-compose logs app
   docker-compose down
   docker-compose up --build
   ```

2. **Health check failing**
   - Check if port 3000 is available
   - Verify the health endpoint: `curl http://localhost:3000/api/health`

3. **MSW not working in Docker**
   - Ensure `NEXT_PUBLIC_API_MOCKING=enabled` is set
   - Check browser console for MSW initialization

### Local Development Issues

1. **MSW Not Working**
   - Check browser console for MSW initialization messages
   - Ensure you're in development mode (`NODE_ENV=development`)
   - Verify the service worker is registered in browser dev tools

2. **Hydration Errors**
   - The application is structured to prevent hydration mismatches
   - All dynamic content is wrapped in `ClientOnly` components
   - Server and client render consistent fallback content

3. **API Errors**
   - Check browser network tab for failed requests
   - Verify MSW handlers are properly configured
   - Look for console error messages

## Deployment

### Docker Production

```bash
# Build production image
docker-compose -f docker-compose.yml up --build

# Run with specific environment
docker-compose -f docker-compose.yml up -d
```

### Local Production Build

```bash
npm run build
npm start
```

## Development

### Adding New API Endpoints
1. Add handlers in `src/mocks/handlers.ts`
2. Update API client in `src/services/api.ts`
3. Add types in `src/types/api.ts`

### Adding New Pages
1. Create server component in `src/app/`
2. Create client component in `src/components/`
3. Use `ClientOnly` wrapper for dynamic content

### Docker Development
1. Make changes to code
2. Rebuild: `docker-compose up --build`
3. Test: `./docker-test.sh`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly (including Docker)
5. Submit a pull request

## License

This project is licensed under the MIT License.
