# AI Forecasting Service

Python microservice for demand forecasting using Prophet and XGBoost.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

Note: Prophet installation may take a few minutes as it compiles from source.

## Running the Service

```bash
python app.py
```

The service will start on `http://localhost:5000`

## API Endpoints

### Health Check
```
GET /health
```

### Generate Forecast
```
POST /api/forecast
Content-Type: application/json

{
  "regionId": "region123",
  "regionCode": "REG001",
  "targetDate": "2024-12-31",
  "modelType": "prophet",  // or "xgboost"
  "historicalData": [  // optional, will generate sample data if not provided
    {
      "date": "2024-01-01",
      "demand": 1000
    },
    ...
  ]
}
```

### List Available Models
```
GET /api/models
```

## Models

- **Prophet**: Facebook's time series forecasting tool, good for seasonal patterns
- **XGBoost**: Gradient boosting model, good for complex non-linear patterns

