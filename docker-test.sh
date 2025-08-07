#!/bin/bash

echo "Testing Docker setup for Propwyse Dashboard..."

# Build the Docker image
echo "Building Docker image..."
docker-compose build

# Start the services
echo "Starting services..."
docker-compose up -d

# Wait for the app to be ready
echo "Waiting for app to be ready..."
sleep 10

# Test the health endpoint
echo "Testing health endpoint..."
curl -f http://localhost:3000/api/health

if [ $? -eq 0 ]; then
    echo "Health check passed!"
else
    echo "Health check failed!"
    docker-compose logs app
    exit 1
fi

# Test the main application
echo "Testing main application..."
curl -f http://localhost:3000

if [ $? -eq 0 ]; then
    echo "Application is running successfully!"
    echo "Docker setup is working correctly!"
    echo "You can now access the app at: http://localhost:3000"
else
    echo "Application test failed!"
    docker-compose logs app
    exit 1
fi

echo "Cleaning up..."
docker-compose down

echo "All tests passed! Docker setup is ready." 