# Food Assistance Network - AI Forecasting Platform

A full-stack web application for regional demand forecasting and inventory optimization for a national non-profit food assistance network.

## Project Structure

```
.
├── frontend/          # Angular application
├── backend/           # NestJS API server
├── ai-service/        # Python AI microservice
└── README.md
```

## Technology Stack

- **Frontend**: Angular 16 with interactive dashboards
- **Backend**: Node.js with NestJS
- **Database**: MongoDB
- **AI Service**: Python (Prophet/XGBoost) for forecasting

## Features

- ✅ AI-powered regional demand forecasts (Prophet & XGBoost)
- ✅ Inventory redistribution suggestions
- ✅ Interactive dashboards for planning and reports
- ✅ Scenario simulation features
- ✅ Donor reporting tools
- ✅ Regional management
- ✅ Real-time inventory tracking

## Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Angular CLI** - Install with `npm install -g @angular/cli`
- **Python** (v3.8 or higher) - [Download](https://www.python.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use MongoDB Atlas
- **npm** or **yarn** package manager

## Setup Instructions

### 1. Clone and Navigate

```bash
cd "/Users/akanksh/Desktop/Obaid"
```

### 2. Backend Setup

```bash
cd backend
npm install

# Create environment file
cp .env.example .env

# Edit .env with your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/food-assistance
# Or use MongoDB Atlas: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/food-assistance
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

### 4. AI Service Setup

```bash
cd ../ai-service

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies (this may take a few minutes)
pip install -r requirements.txt
```

**Note**: Prophet installation may take 5-10 minutes as it compiles from source.

## Running the Application

You need to run three services simultaneously. Open three terminal windows:

### Terminal 1: MongoDB
```bash
# If using local MongoDB:
mongod

# Or ensure MongoDB is running as a service
```

### Terminal 2: AI Service
```bash
cd ai-service
source venv/bin/activate  # On Windows: venv\Scripts\activate
python app.py
```
The AI service will start on `http://localhost:5000`

### Terminal 3: Backend
```bash
cd backend
npm run start:dev
```
The backend will start on `http://localhost:3000`

### Terminal 4: Frontend
```bash
cd frontend
ng serve
```
The frontend will be available at `http://localhost:4200`

## Quick Start (All Services)

Alternatively, you can use these commands in separate terminals:

```bash
# Terminal 1 - AI Service
cd ai-service && source venv/bin/activate && python app.py

# Terminal 2 - Backend
cd backend && npm run start:dev

# Terminal 3 - Frontend
cd frontend && ng serve
```

## API Endpoints

### Backend (NestJS) - Port 3000

- `GET /regions` - List all regions
- `POST /regions` - Create a region
- `GET /forecasts` - List all forecasts
- `POST /forecasts/generate` - Generate AI forecast
- `GET /inventory` - List inventory items
- `POST /inventory` - Add inventory item
- `GET /inventory/redistribution-suggestions/:regionId` - Get redistribution suggestions
- `GET /scenarios` - List scenarios
- `POST /scenarios` - Create scenario
- `POST /scenarios/run` - Run scenario simulation
- `GET /reports/dashboard` - Dashboard summary
- `GET /reports/donor` - Donor report
- `GET /reports/forecast/:regionId` - Forecast report

### AI Service (Python) - Port 5000

- `GET /health` - Health check
- `POST /api/forecast` - Generate forecast
- `GET /api/models` - List available models

## Sample Data

To get started, you can create sample regions and inventory items through the frontend interface. The AI service will generate sample historical data if none is provided.

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongosh` or check MongoDB Compass
- Verify connection string in `backend/.env`
- Check firewall settings if using remote MongoDB

### AI Service Issues
- Ensure virtual environment is activated
- Check that Prophet/XGBoost installed correctly: `pip list | grep -E "prophet|xgboost"`
- If Prophet fails to install, try: `conda install -c conda-forge prophet`

### Frontend Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check Angular CLI version: `ng version`

### CORS Issues
- Ensure backend CORS_ORIGIN in `.env` matches frontend URL (default: http://localhost:4200)

## Development

### Backend Development
- Uses NestJS with hot-reload in development mode
- TypeScript with strict type checking
- MongoDB with Mongoose ODM

### Frontend Development
- Angular 16 with TypeScript
- Component-based architecture
- HTTP client for API communication

### AI Service Development
- Flask REST API
- Supports both Prophet and XGBoost models
- Can be extended with additional models

## Production Deployment

1. Build frontend: `cd frontend && ng build --prod`
2. Build backend: `cd backend && npm run build`
3. Set production environment variables
4. Use process manager (PM2) for Node.js services
5. Use Gunicorn or similar for Python service
6. Configure reverse proxy (Nginx) for frontend

## License

MIT

