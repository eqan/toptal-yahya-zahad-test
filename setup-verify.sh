#!/bin/bash

echo "Token Management API - Setup Verification"
echo "=========================================="
echo ""

# Check Node.js version
echo "Checking Node.js version..."
node --version

# Check npm version
echo "Checking npm version..."
npm --version

# Check if .env.local exists
if [ -f .env.local ]; then
    echo ".env.local file exists"
else
    echo "WARNING: .env.local file not found. Creating from example..."
    cp .env.example .env.local
    echo "Created .env.local from .env.example"
fi

echo ""
echo "Project Structure:"
echo "------------------"
echo "Next.js 16 (App Router)"
echo "TypeScript 5"
echo "TypeORM for PostgreSQL"
echo "Zod for validation"
echo "TailwindCSS for styling"
echo ""

echo "Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "Build successful!"
    echo ""
    echo "Next Steps:"
    echo "-----------"
    echo "1. Make sure PostgreSQL is running:"
    echo "   - Using Docker: docker-compose up -d postgres"
    echo "   - Or local PostgreSQL on port 5432"
    echo ""
    echo "2. Update .env.local with your database credentials if needed"
    echo ""
    echo "3. Start the development server:"
    echo "   npm run dev"
    echo ""
    echo "4. Open http://localhost:3000"
    echo ""
else
    echo ""
    echo "Build failed. Please check the errors above."
    exit 1
fi

