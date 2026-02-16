# 🚀 START HERE - Running the Application

## ✅ What's Already Done

1. ✅ **Backend dependencies installed** (`backend/node_modules`)
2. ✅ **Frontend dependencies installed** (`frontend/node_modules`)
3. ✅ **Python virtual environment created** (`ai-service/venv`)
4. ✅ **Python packages installed** (Flask, XGBoost, Pandas, etc.)
5. ✅ **Environment file created** (`backend/.env`)

## 🎯 Quick Start (3 Simple Steps)

### Step 1: Start MongoDB

**Option A: If MongoDB is already installed**
```bash
# Check if running
mongosh mongodb://localhost:27017/food-assistance

# If not running, start it:
brew services start mongodb-community  # macOS
# OR
sudo systemctl start mongod  # Linux
```

**Option B: Use Docker**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option C: Use MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Update `backend/.env` with your connection string

### Step 2: Start All Services

Open **3 separate terminal windows** and run:

**Terminal 1 - AI Service:**
```bash
cd /Users/akanksh/Desktop/Obaid/ai-service
./venv/bin/python app.py
```

**Terminal 2 - Backend:**
```bash
cd /Users/akanksh/Desktop/Obaid/backend
npm run start:dev
```

**Terminal 3 - Frontend:**
```bash
cd /Users/akanksh/Desktop/Obaid/frontend
ng serve
```

### Step 3: Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3000
- **AI Service**: http://localhost:5000

## 🧪 Testing the AI Service for Forecasts

### Method 1: Using curl (Command Line)

```bash
# Health check
curl http://localhost:5000/health

# Generate forecast with Prophet
curl -X POST http://localhost:5000/api/forecast \
  -H "Content-Type: application/json" \
  -d '{
    "regionId": "region123",
    "regionCode": "REG001",
    "targetDate": "2024-12-31",
    "modelType": "prophet"
  }'

# Generate forecast with XGBoost
curl -X POST http://localhost:5000/api/forecast \
  -H "Content-Type: application/json" \
  -d '{
    "regionId": "region123",
    "regionCode": "REG001",
    "targetDate": "2024-12-31",
    "modelType": "xgboost"
  }'
```

### Method 2: Using the Frontend UI

1. Open http://localhost:4200
2. Click **"Forecasts"** in the navigation bar
3. Fill in the form:
   - **Region Code**: REG001
   - **Region ID**: region123
   - **Target Date**: 2024-12-31
   - **Model Type**: Prophet or XGBoost
4. Click **"Generate Forecast"**
5. View the result in the table below

### Method 3: Through Backend API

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

## 📋 Environment Variables

The `.env` file is located at: `backend/.env`

Current configuration:
```env
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:4200
```

**To change MongoDB connection** (e.g., for MongoDB Atlas):
```bash
cd backend
# Edit .env file and update MONGODB_URI
```

## 🔍 Verify Everything is Working

### Check AI Service
```bash
curl http://localhost:5000/health
# Expected: {"status":"healthy","prophet_available":false,"xgboost_available":true}
```

### Check Backend
```bash
curl http://localhost:3000/regions
# Expected: [] (empty array)
```

### Check Frontend
Open http://localhost:4200 - you should see the dashboard

## 📚 Additional Documentation

- **Detailed Setup**: See `SETUP.md`
- **Running Guide**: See `RUNNING_GUIDE.md`
- **Project Structure**: See `PROJECT_STRUCTURE.md`
- **Main README**: See `README.md`

## 🐛 Common Issues

### MongoDB Not Running
```bash
# Test connection
mongosh mongodb://localhost:27017/food-assistance

# If fails, start MongoDB or use MongoDB Atlas
```

### Port Already in Use
```bash
# Find and kill process
lsof -ti:3000 | xargs kill  # Backend
lsof -ti:5000 | xargs kill  # AI Service
lsof -ti:4200 | xargs kill  # Frontend
```

### AI Service Not Starting
```bash
cd ai-service
./venv/bin/pip install -r requirements.txt
```

## 🎉 You're Ready!

Once all three services are running, you can:
1. Create regions through the frontend
2. Add inventory items
3. Generate AI-powered forecasts
4. Run scenario simulations
5. View comprehensive reports

Happy coding! 🚀

