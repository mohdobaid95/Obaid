# Quick Start Guide - Running the Application

## ✅ Dependencies Installed

- ✅ Backend dependencies installed
- ✅ Frontend dependencies installed  
- ✅ Python virtual environment created

## Step 1: MongoDB Setup

### Check if MongoDB is running:
```bash
# Try to connect
mongosh mongodb://localhost:27017/food-assistance
```

### If MongoDB is not running, choose one option:

**Option A: Install MongoDB locally**
```bash
# macOS
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option B: Use MongoDB Atlas (Cloud - Free)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `backend/.env` file

### Create backend/.env file:
```bash
cd /Users/akanksh/Desktop/Obaid/backend
cat > .env << 'EOF'
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:4200
EOF
```

## Step 2: Start Services

Open **3 separate terminal windows**:

### Terminal 1: AI Service (Python)
```bash
cd /Users/akanksh/Desktop/Obaid/ai-service
./venv/bin/python app.py
```
**Expected output:**
```
Starting AI Service on port 5000
Prophet available: True/False
XGBoost available: True
 * Running on http://0.0.0.0:5000
```

### Terminal 2: Backend (NestJS)
```bash
cd /Users/akanksh/Desktop/Obaid/backend
npm run start:dev
```
**Expected output:**
```
[Nest] Starting Nest application...
Backend server running on http://localhost:3000
```

### Terminal 3: Frontend (Angular)
```bash
cd /Users/akanksh/Desktop/Obaid/frontend
ng serve
```
**Expected output:**
```
✔ Browser application bundle generation complete.
** Angular Live Development Server is listening on localhost:4200 **
```

## Step 3: Access the Application

1. **Frontend**: Open http://localhost:4200 in your browser
2. **Backend API**: http://localhost:3000
3. **AI Service**: http://localhost:5000

## Step 4: Test AI Service for Forecasts

### Method 1: Using curl
```bash
curl -X POST http://localhost:5000/api/forecast \
  -H "Content-Type: application/json" \
  -d '{
    "regionId": "region123",
    "regionCode": "REG001",
    "targetDate": "2024-12-31",
    "modelType": "prophet"
  }'
```

### Method 2: Using the Frontend UI
1. Navigate to http://localhost:4200
2. Click **"Forecasts"** in the navigation bar
3. Fill in the form:
   - **Region Code**: REG001
   - **Region ID**: region123 (or any ID)
   - **Target Date**: Select a future date (e.g., 2024-12-31)
   - **Model Type**: Choose "Prophet" or "XGBoost"
4. Click **"Generate Forecast"**
5. The forecast will appear in the "Active Forecasts" table

### Method 3: Direct API Call to Backend
```bash
curl -X POST http://localhost:3000/forecasts/generate \
  -H "Content-Type: application/json" \
  -d '{
    "regionId": "region123",
    "regionCode": "REG001",
    "targetDate": "2024-12-31T00:00:00.000Z",
    "modelType": "prophet"
  }'
```

## Step 5: Verify All Services

### Check AI Service Health
```bash
curl http://localhost:5000/health
```
**Expected response:**
```json
{
  "status": "healthy",
  "prophet_available": true,
  "xgboost_available": true
}
```

### Check Backend API
```bash
curl http://localhost:3000/regions
```
**Expected response:** `[]` (empty array initially)

### Check Available Models
```bash
curl http://localhost:5000/api/models
```

## Environment Variables Summary

### Backend (.env file location: `backend/.env`)
```
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:4200
```

### AI Service
- Port: 5000 (default, can be changed with PORT environment variable)
- No .env file needed (uses defaults)

## Troubleshooting

### MongoDB Connection Error
```bash
# Test MongoDB connection
mongosh mongodb://localhost:27017/food-assistance

# If using MongoDB Atlas, update MONGODB_URI in backend/.env
```

### Port Already in Use
```bash
# Find process using port 3000
lsof -ti:3000

# Kill process
lsof -ti:3000 | xargs kill

# Or change port in backend/.env
```

### AI Service Not Starting
```bash
# Check if virtual environment is activated
cd ai-service
./venv/bin/python app.py

# Install missing dependencies
./venv/bin/pip install -r requirements.txt
```

### Frontend Build Errors
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## Next Steps

1. Create a region through the frontend (Dashboard → Regions)
2. Add inventory items (Inventory page)
3. Generate forecasts (Forecasts page)
4. Run scenario simulations (Scenarios page)
5. View reports (Reports page)

