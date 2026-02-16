# Port Change Notice

The AI service port has been changed from **5000** to **5050**.

## Changes Made

1. ✅ **AI Service** (`ai-service/app.py`): Updated to run on port 5050
2. ✅ **Backend Service** (`backend/src/forecasts/forecasts.service.ts`): Updated default URL to port 5050

## Action Required

### Update Backend .env File

You need to manually update the `backend/.env` file:

```bash
cd /Users/akanksh/Desktop/Obaid/backend
```

Edit the `.env` file and change:
```env
AI_SERVICE_URL=http://localhost:5000
```

To:
```env
AI_SERVICE_URL=http://localhost:5050
```

### Or create/update .env file:

```bash
cd /Users/akanksh/Desktop/Obaid/backend
cat > .env << 'EOF'
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5050
CORS_ORIGIN=http://localhost:4200
EOF
```

## Testing

After updating the .env file, test the connection:

```bash
# Start AI service
cd /Users/akanksh/Desktop/Obaid/ai-service
./venv/bin/python app.py
# Should show: Starting AI Service on port 5050

# In another terminal, test it
curl http://localhost:5050/health

# Start backend (after updating .env)
cd /Users/akanksh/Desktop/Obaid/backend
npm run start:dev
```

## Updated URLs

- **AI Service**: http://localhost:5050 (changed from 5000)
- **Backend API**: http://localhost:3000 (unchanged)
- **Frontend**: http://localhost:4200 (unchanged)

