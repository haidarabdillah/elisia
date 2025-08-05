#!/bin/bash

# Elisia Ethereum API Test Script

echo "🧪 Testing Elisia Ethereum API..."
echo "=================================="

# Base URL
BASE_URL="http://localhost:3000"

# Test 1: Health Check
echo "1. Testing health endpoint..."
curl -s "$BASE_URL/health" | head -c 200
echo -e "\n"

# Test 2: API Info
echo "2. Testing API info endpoint..."
curl -s "$BASE_URL/" | head -c 200
echo -e "\n"

# Test 3: Get Dummy Transactions
echo "3. Testing transactions endpoint..."
curl -s "$BASE_URL/api/ethereum/transactions" | head -c 300
echo -e "\n"

# Test 4: Validate Address
echo "4. Testing address validation..."
curl -s "$BASE_URL/api/ethereum/address/0x742E8a9c98F8E4e0d5F5F5F5F5F5F5F5F5F5F5F5/validate" | head -c 200
echo -e "\n"

# Test 5: Network Info
echo "5. Testing network info..."
curl -s "$BASE_URL/api/ethereum/network/info" | head -c 300
echo -e "\n"

echo "✅ API tests completed!"
echo "🌐 Full documentation available at: $BASE_URL/swagger"
