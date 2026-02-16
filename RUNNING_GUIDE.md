# Running the Application - Complete Guide

## ✅ Setup Complete!

All dependencies have been installed:
- ✅ Backend (NestJS) dependencies
- ✅ Frontend (Angular) dependencies  
- ✅ AI Service Python virtual environment
- ✅ Environment file created (`backend/.env`)

## 🚀 Quick Start (3 Terminal Windows)

### Terminal 1: AI Service
```bash
cd /Users/akanksh/Desktop/Obaid/ai-service
./venv/bin/python app.py
```
**Expected Output:**
```
Starting AI Service on port 5000
Prophet available: False (or True if installed)
XGBoost available: True
 * Running on http://0.0.0.0:5000
```

### Terminal 2: Backend
```bash
cd /Users/akanksh/Desktop/Obaid/backend
npm run start:dev
```
**Expected Output:**
```
[Nest] Starting Nest application...
[Nest] Application successfully started
Backend server running on http://localhost:3000
```

### Terminal 3: Frontend
```bash
cd /Users/akanksh/Desktop/Obaid/frontend
ng serve
```
**Expected Output:**
```
✔ Browser application bundle generation complete.
** Angular Live Development Server is listening on localhost:4200 **
```

## 📋 MongoDB Setup

### Option 1: Check if MongoDB is Already Running
```bash
# Test connection
mongosh mongodb://localhost:27017/food-assistance
```

### Option 2: Start Local MongoDB (macOS)
```bash
# If installed via Homebrew
brew services start mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

### Option 3: Use Docker
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### Option 4: MongoDB Atlas (Cloud - Recommended for Testing)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-assistance
   ```

## 🔧 Environment Variables

The `.env` file has been created at `backend/.env` with:
```env
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:4200
```

## 🧪 Testing the AI Service

### Method 1: Using the Test Script
```bash
# Make sure AI service is running first
cd /Users/akanksh/Desktop/Obaid
./test-ai-service.sh
```

### Method 2: Manual curl Commands

#### Health Check
```bash
curl http://localhost:5000/health
```

#### List Available Models
```bash
curl http://localhost:5000/api/models
```

#### Generate Forecast (Prophet)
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

#### Generate Forecast (XGBoost)
```bash
curl -X POST http://localhost:5000/api/forecast \
  -H "Content-Type: application/json" \
  -d '{
    "regionId": "region123",
    "regionCode": "REG001",
    "targetDate": "2024-12-31",
    "modelType": "xgboost"
  }'
```

### Method 3: Using the Frontend UI

1. **Start all services** (see Quick Start above)
2. **Open browser**: http://localhost:4200
3. **Navigate to "Forecasts"** page
4. **Fill in the form**:
   - Region Code: `REG001`
   - Region ID: `region123` (or any ID)
   - Target Date: Select a future date
   - Model Type: Choose `Prophet` or `XGBoost`
5. **Click "Generate Forecast"**
6. **View results** in the "Active Forecasts" table

### Method 4: Through Backend API

The backend acts as a proxy to the AI service:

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

## 📊 Expected Forecast Response

```json
{
  "predictedDemand": 1250,
  "confidenceInterval": {
    "lower": 1100,
    "upper": 1400
  },
  "modelType": "prophet",
  "regionId": "region123",
  "regionCode": "REG001",
  "targetDate": "2024-12-31",
  "forecastDate": "2024-02-10T17:00:00.000Z",
  "features": {
    "historicalAverage": 1000.5,
    "historicalStd": 50.2,
    "dataPoints": 90
  }
}
```

## 🔍 Verifying All Services

### Check AI Service
```bash
curl http://localhost:5000/health
# Should return: {"status":"healthy","prophet_available":true/false,"xgboost_available":true}
```

### Check Backend
```bash
curl http://localhost:3000/regions
# Should return: [] (empty array initially)
```

### Check Frontend
Open http://localhost:4200 in your browser - you should see the dashboard

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Test MongoDB
mongosh mongodb://localhost:27017/food-assistance

# If connection fails, check:
# 1. Is MongoDB running?
# 2. Is the connection string correct in backend/.env?
# 3. For MongoDB Atlas, ensure IP whitelist includes your IP
```

### Port Already in Use
```bash
# Find process using port
lsof -ti:3000  # Backend
lsof -ti:5000  # AI Service
lsof -ti:4200  # Frontend

# Kill process
lsof -ti:3000 | xargs kill
```

### AI Service Import Errors
```bash
cd ai-service
./venv/bin/pip install -r requirements.txt --force-reinstall

# Note: Prophet may take 5-10 minutes to install
# If Prophet fails, XGBoost will still work
```

### Frontend Build Errors
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## 📝 Next Steps

1. **Create Regions**: Use the frontend or API to create regions
2. **Add Inventory**: Add inventory items through the Inventory page
3. **Generate Forecasts**: Use the Forecasts page to generate AI predictions
4. **Run Scenarios**: Test different scenarios on the Scenarios page
5. **View Reports**: Check the Reports page for analytics

## 🎯 Quick Reference

| Service | Port | URL | Command |
|---------|------|-----|---------|
| AI Service | 5000 | http://localhost:5000 | `./venv/bin/python app.py` |
| Backend | 3000 | http://localhost:3000 | `npm run start:dev` |
| Frontend | 4200 | http://localhost:4200 | `ng serve` |
| MongoDB | 27017 | mongodb://localhost:27017 | `mongod` or Docker |

## 📚 Additional Resources

- **Main README**: See `README.md` for project overview
- **Setup Guide**: See `SETUP.md` for detailed setup instructions
- **Project Structure**: See `PROJECT_STRUCTURE.md` for code organization

