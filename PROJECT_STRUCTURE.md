# Project Structure

## Directory Layout

```
Obaid/
├── backend/                    # NestJS Backend API
│   ├── src/
│   │   ├── forecasts/         # Forecast management module
│   │   │   ├── dto/           # Data Transfer Objects
│   │   │   ├── schemas/       # MongoDB schemas
│   │   │   ├── forecasts.controller.ts
│   │   │   ├── forecasts.service.ts
│   │   │   └── forecasts.module.ts
│   │   ├── inventory/         # Inventory management module
│   │   │   ├── dto/
│   │   │   ├── schemas/
│   │   │   ├── inventory.controller.ts
│   │   │   ├── inventory.service.ts
│   │   │   └── inventory.module.ts
│   │   ├── regions/           # Region management module
│   │   │   ├── dto/
│   │   │   ├── schemas/
│   │   │   ├── regions.controller.ts
│   │   │   ├── regions.service.ts
│   │   │   └── regions.module.ts
│   │   ├── scenarios/         # Scenario simulation module
│   │   │   ├── dto/
│   │   │   ├── schemas/
│   │   │   ├── scenarios.controller.ts
│   │   │   ├── scenarios.service.ts
│   │   │   └── scenarios.module.ts
│   │   ├── reports/           # Reporting module
│   │   │   ├── reports.controller.ts
│   │   │   ├── reports.service.ts
│   │   │   └── reports.module.ts
│   │   ├── app.module.ts      # Main application module
│   │   └── main.ts            # Application entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── nest-cli.json
│
├── frontend/                   # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── dashboard/      # Dashboard overview
│   │   │   │   ├── forecasts/      # Forecast management UI
│   │   │   │   ├── inventory/      # Inventory management UI
│   │   │   │   ├── scenarios/      # Scenario simulation UI
│   │   │   │   ├── reports/        # Reports UI
│   │   │   │   └── navbar/         # Navigation component
│   │   │   ├── app.component.ts
│   │   │   ├── app.module.ts
│   │   │   └── app-routing.module.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── package.json
│   ├── angular.json
│   └── tsconfig.json
│
├── ai-service/                 # Python AI Microservice
│   ├── app.py                  # Flask application with forecasting models
│   ├── requirements.txt        # Python dependencies
│   └── README.md
│
├── README.md                   # Main project documentation
├── SETUP.md                    # Detailed setup guide
└── .gitignore
```

## Key Features Implemented

### Backend (NestJS)
- ✅ RESTful API with proper structure
- ✅ MongoDB integration with Mongoose
- ✅ Region management (CRUD operations)
- ✅ Forecast management with AI service integration
- ✅ Inventory management with redistribution suggestions
- ✅ Scenario simulation engine
- ✅ Comprehensive reporting system
- ✅ CORS configuration
- ✅ Environment variable management

### Frontend (Angular)
- ✅ Dashboard with overview statistics
- ✅ Forecast generation interface
- ✅ Inventory management interface
- ✅ Scenario simulation interface
- ✅ Reports interface (donor reports, forecast reports)
- ✅ Navigation with routing
- ✅ Responsive UI components
- ✅ HTTP client integration

### AI Service (Python/Flask)
- ✅ Prophet time series forecasting
- ✅ XGBoost gradient boosting forecasting
- ✅ Sample data generation
- ✅ RESTful API endpoints
- ✅ Health check endpoint
- ✅ Model availability checking
- ✅ Confidence interval calculation

## Database Schemas

### Region
- code (unique)
- name
- state
- population
- povertyRate
- coordinates
- active

### Forecast
- regionId
- regionCode
- forecastDate
- targetDate
- predictedDemand
- confidenceInterval
- modelType
- features
- status

### InventoryItem
- regionId
- regionCode
- category
- itemName
- quantity
- unit
- expiryDate
- status
- location

### Redistribution
- fromRegionId
- toRegionId
- itemId
- quantity
- reason
- status
- priority
- estimatedDeliveryDate

### Scenario
- name
- description
- regionId
- parameters
- results
- status
- createdBy

## API Endpoints Summary

### Regions
- `GET /regions` - List all regions
- `POST /regions` - Create region
- `GET /regions/:id` - Get region
- `PATCH /regions/:id` - Update region
- `DELETE /regions/:id` - Delete region

### Forecasts
- `GET /forecasts` - List all forecasts
- `GET /forecasts/active` - Get active forecasts
- `GET /forecasts/region/:regionId` - Get forecasts by region
- `POST /forecasts` - Create forecast
- `POST /forecasts/generate` - Generate AI forecast
- `GET /forecasts/:id` - Get forecast

### Inventory
- `GET /inventory` - List all inventory
- `GET /inventory/region/:regionId` - Get inventory by region
- `POST /inventory` - Add inventory item
- `PATCH /inventory/:id` - Update inventory
- `GET /inventory/redistribution-suggestions/:regionId` - Get suggestions
- `POST /inventory/redistribution` - Create redistribution
- `GET /inventory/redistribution/all` - List redistributions

### Scenarios
- `GET /scenarios` - List scenarios
- `POST /scenarios` - Create scenario
- `POST /scenarios/run` - Run scenario
- `GET /scenarios/:id` - Get scenario

### Reports
- `GET /reports/dashboard` - Dashboard summary
- `GET /reports/donor` - Donor report
- `GET /reports/forecast/:regionId` - Forecast report

## Technology Stack Details

- **Backend**: NestJS 10, TypeScript, MongoDB, Mongoose
- **Frontend**: Angular 16, TypeScript, RxJS
- **AI Service**: Python 3.8+, Flask, Prophet, XGBoost, Pandas, NumPy
- **Database**: MongoDB
- **Package Managers**: npm (Node.js), pip (Python)

