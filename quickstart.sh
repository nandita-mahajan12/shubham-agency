#!/bin/bash
# Quick Start Script for Shubham Agency MERN Stack

echo "========================================"
echo "Shubham Agency - MERN Stack"
echo "Quick Start Guide"
echo "========================================"
echo ""

echo "Step 1: Installing Backend Dependencies..."
cd backend
npm install || { echo "Backend installation failed!"; exit 1; }

echo ""
echo "Step 2: Installing Frontend Dependencies..."
cd ../frontend
npm install || { echo "Frontend installation failed!"; exit 1; }

echo ""
echo "========================================"
echo "Installation Complete!"
echo "========================================"
echo ""
echo "Open two terminals:"
echo ""
echo "Terminal 1:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2:"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:5173"
echo "Admin password: shubham123"
echo ""
