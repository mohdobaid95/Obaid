# Quick Setup Guide

## Step-by-Step Setup

### 1. Install Prerequisites

```bash
# Install Node.js (if not already installed)
# Visit https://nodejs.org/ and download v18+

# Install Angular CLI globally
npm install -g @angular/cli

# Install MongoDB (if using locally)
# Visit https://www.mongodb.com/try/download/community
# Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create .env file
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:4200
EOF

# Test backend (optional)
npm run start:dev
# Press Ctrl+C to stop
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install

# Test frontend (optional)
ng serve
# Press Ctrl+C to stop
```

### 4. AI Service Setup

```bash
cd ../ai-service

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# OR
venv\Scripts\activate  # Windows

# Install Python dependencies
pip install -r requirements.txt

# Note: Prophet installation may take 5-10 minutes
# If Prophet fails, try: conda install -c conda-forge prophet

# Test AI service (optional)
python app.py
# Press Ctrl+C to stop
```

### 5. Start All Services

Open **4 separate terminal windows**:

**Terminal 1 - MongoDB:**
```bash
# If using local MongoDB:
mongod

# Or ensure MongoDB service is running
# Check with: mongosh
```

**Terminal 2 - AI Service:**
```bash
cd ai-service
source venv/bin/activate  # Windows: venv\Scripts\activate
python app.py
```

**Terminal 3 - Backend:**
```bash
cd backend
npm run start:dev
```

**Terminal 4 - Frontend:**
```bash
cd frontend
ng serve
```

### 6. Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3000
- **AI Service**: http://localhost:5000

## Verify Installation

### Check Backend
```bash
curl http://localhost:3000/regions
```

### Check AI Service
```bash
curl http://localhost:5000/health
```

### Check Frontend
Open http://localhost:4200 in your browser

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running: `mongosh` or check MongoDB Compass
- Update `MONGODB_URI` in `backend/.env`
- For MongoDB Atlas, use: `mongodb+srv://username:password@cluster.mongodb.net/food-assistance`

### AI Service Import Errors
- Ensure virtual environment is activated
- Reinstall dependencies: `pip install -r requirements.txt --force-reinstall`
- For Prophet on macOS, you may need: `brew install cmake`

### Frontend Build Errors
- Clear cache: `rm -rf node_modules package-lock.json && npm install`
- Check Node version: `node --version` (should be v18+)

### CORS Errors
- Ensure `CORS_ORIGIN` in `backend/.env` matches frontend URL
- Default is `http://localhost:4200`

## Next Steps

1. Create sample regions through the frontend
2. Add inventory items
3. Generate forecasts using the AI service
4. Explore scenario simulations
5. Generate reports

## Development Tips

- Backend hot-reloads automatically in dev mode
- Frontend hot-reloads automatically
- AI service runs in debug mode (restart after code changes)
- Use MongoDB Compass to view database contents

