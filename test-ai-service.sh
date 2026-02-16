#!/bin/bash

# Test AI Service Script
# This script tests the AI forecasting service

echo "=========================================="
echo "Testing AI Forecasting Service"
echo "=========================================="
echo ""

BASE_URL="http://localhost:5000"

# Test 1: Health Check
echo "1. Testing Health Endpoint..."
HEALTH_RESPONSE=$(curl -s "$BASE_URL/health")
echo "Response: $HEALTH_RESPONSE"
echo ""

# Test 2: List Available Models
echo "2. Testing Available Models..."
MODELS_RESPONSE=$(curl -s "$BASE_URL/api/models")
echo "Response: $MODELS_RESPONSE"
echo ""

# Test 3: Generate Forecast with Prophet
echo "3. Testing Forecast Generation (Prophet)..."
FORECAST_RESPONSE=$(curl -s -X POST "$BASE_URL/api/forecast" \
  -H "Content-Type: application/json" \
  -d '{
    "regionId": "region123",
    "regionCode": "REG001",
    "targetDate": "2024-12-31",
    "modelType": "prophet"
  }')
echo "Response: $FORECAST_RESPONSE"
echo ""

# Test 4: Generate Forecast with XGBoost
echo "4. Testing Forecast Generation (XGBoost)..."
XGBOOST_RESPONSE=$(curl -s -X POST "$BASE_URL/api/forecast" \
  -H "Content-Type: application/json" \
  -d '{
    "regionId": "region456",
    "regionCode": "REG002",
    "targetDate": "2024-12-31",
    "modelType": "xgboost"
  }')
echo "Response: $XGBOOST_RESPONSE"
echo ""

echo "=========================================="
echo "Tests Complete!"
echo "=========================================="

