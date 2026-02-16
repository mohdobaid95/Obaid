# Starting the Application - Step by Step

## Prerequisites Check

✅ Node.js v24.12.0 installed
✅ npm 11.6.2 installed  
✅ Python 3.13.5 installed
⚠️ MongoDB - Need to check if running

## Step 1: MongoDB Setup

### Option A: Local MongoDB
If MongoDB is installed but not in PATH, try:
```bash
# Check if MongoDB is running as a service
brew services list | grep mongodb  # macOS
# OR
sudo systemctl status mongod  # Linux

# Start MongoDB if installed
brew services start mongodb-community  # macOS
# OR
sudo systemctl start mongod  # Linux
```

### Option B: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `backend/.env` with: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-assistance`

### Option C: Docker MongoDB
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Step 2: Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### AI Service
```bash
cd ai-service
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## Step 3: Create Environment File

Create `backend/.env`:
```bash
cd backend
cat > .env << 'EOF'
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:4200
EOF
```

## Step 4: Start Services

Open **4 separate terminal windows**:

### Terminal 1: AI Service
```bash
cd /Users/akanksh/Desktop/Obaid/ai-service
source venv/bin/activate
python app.py
```
Expected output: `Starting AI Service on port 5000`

### Terminal 2: Backend
```bash
cd /Users/akanksh/Desktop/Obaid/backend
npm run start:dev
```
Expected output: `Backend server running on http://localhost:3000`

### Terminal 3: Frontend
```bash
cd /Users/akanksh/Desktop/Obaid/frontend
ng serve
```
Expected output: `Application is running at http://localhost:4200`

### Terminal 4: MongoDB (if using local)
```bash
# Only if MongoDB is not running as a service
mongod --dbpath /path/to/data
```

## Step 5: Verify Services

### Check AI Service
```bash
curl http://localhost:5000/health
```

### Check Backend
```bash
curl http://localhost:3000/regions
```

### Check Frontend
Open browser: http://localhost:4200

## Step 6: Test AI Service for Forecasts

### Using curl:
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

### Using the Frontend:
1. Navigate to http://localhost:4200
2. Click "Forecasts" in the navbar
3. Fill in the form:
   - Region Code: REG001
   - Region ID: (any ID, e.g., region123)
   - Target Date: Select a future date
   - Model Type: Choose Prophet or XGBoost
4. Click "Generate Forecast"

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `backend/.env`
- Test connection: `mongosh mongodb://localhost:27017/food-assistance`

### Port Already in Use
- Change ports in `.env` files
- Kill process: `lsof -ti:3000 | xargs kill` (for port 3000)

### AI Service Import Errors
- Ensure virtual environment is activated
- Reinstall: `pip install -r requirements.txt --force-reinstall`

