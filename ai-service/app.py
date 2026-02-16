from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import json
import os

# Try to import Prophet and XGBoost
try:
    from prophet import Prophet
    PROPHET_AVAILABLE = True
except ImportError:
    PROPHET_AVAILABLE = False
    print("Warning: Prophet not available. Install with: pip install prophet")

try:
    import xgboost as xgb
    XGBOOST_AVAILABLE = True
except ImportError:
    XGBOOST_AVAILABLE = False
    print("Warning: XGBoost not available. Install with: pip install xgboost")

app = Flask(__name__)
CORS(app)

# Configuration
PORT = int(os.getenv('PORT', 5050))


def generate_sample_historical_data(days=90):
    """Generate sample historical demand data for demonstration"""
    dates = pd.date_range(end=datetime.now(), periods=days, freq='D')
    
    # Generate realistic demand with seasonality and noise
    base_demand = 1000
    trend = np.linspace(0, 200, days)
    seasonality = 100 * np.sin(2 * np.pi * np.arange(days) / 7)  # Weekly pattern
    noise = np.random.normal(0, 50, days)
    
    demand = base_demand + trend + seasonality + noise
    demand = np.maximum(demand, 100)  # Ensure non-negative
    
    return pd.DataFrame({
        'date': dates,
        'demand': demand.astype(int)
    })


def forecast_with_prophet(historical_data, target_date, periods=30):
    """Generate forecast using Prophet"""
    if not PROPHET_AVAILABLE:
        raise ValueError("Prophet is not available. Please install it.")
    
    # Prepare data for Prophet
    df = historical_data.copy()
    df.columns = ['ds', 'y']
    
    # Initialize and fit model
    model = Prophet(
        yearly_seasonality=False,
        weekly_seasonality=True,
        daily_seasonality=False,
        seasonality_mode='multiplicative'
    )
    model.fit(df)
    
    # Create future dataframe
    future = model.make_future_dataframe(periods=periods)
    forecast = model.predict(future)
    
    # Get prediction for target date
    target_forecast = forecast[forecast['ds'] == pd.to_datetime(target_date)]
    
    if len(target_forecast) == 0:
        # If target date is beyond forecast, use the last prediction
        target_forecast = forecast.tail(1)
    
    predicted_demand = float(target_forecast['yhat'].iloc[0])
    lower_bound = float(target_forecast['yhat_lower'].iloc[0])
    upper_bound = float(target_forecast['yhat_upper'].iloc[0])
    
    return {
        'predictedDemand': max(0, int(predicted_demand)),
        'confidenceInterval': {
            'lower': max(0, int(lower_bound)),
            'upper': max(0, int(upper_bound))
        },
        'modelType': 'prophet'
    }


def forecast_with_xgboost(historical_data, target_date):
    """Generate forecast using XGBoost"""
    if not XGBOOST_AVAILABLE:
        raise ValueError("XGBoost is not available. Please install it.")
    
    # Prepare features
    df = historical_data.copy()
    df['date'] = pd.to_datetime(df['date'])
    df['day_of_week'] = df['date'].dt.dayofweek
    df['day_of_month'] = df['date'].dt.day
    df['month'] = df['date'].dt.month
    df['lag_1'] = df['demand'].shift(1)
    df['lag_7'] = df['demand'].shift(7)
    df['rolling_mean_7'] = df['demand'].rolling(window=7).mean()
    df = df.dropna()
    
    # Features and target
    feature_cols = ['day_of_week', 'day_of_month', 'month', 'lag_1', 'lag_7', 'rolling_mean_7']
    X = df[feature_cols].values
    y = df['demand'].values
    
    # Train model
    model = xgb.XGBRegressor(
        n_estimators=100,
        max_depth=5,
        learning_rate=0.1,
        random_state=42
    )
    model.fit(X, y)
    
    # Prepare target date features
    target_dt = pd.to_datetime(target_date)
    last_demand = df['demand'].iloc[-1]
    last_7_mean = df['demand'].tail(7).mean()
    
    target_features = np.array([[
        target_dt.dayofweek,
        target_dt.day,
        target_dt.month,
        last_demand,
        df['demand'].iloc[-7] if len(df) >= 7 else last_demand,
        last_7_mean
    ]])
    
    # Predict
    prediction = model.predict(target_features)[0]
    
    # Simple confidence interval (using model's uncertainty estimation)
    # In production, use proper uncertainty quantification
    std_dev = df['demand'].std()
    lower_bound = prediction - 1.96 * std_dev
    upper_bound = prediction + 1.96 * std_dev
    
    return {
        'predictedDemand': max(0, int(prediction)),
        'confidenceInterval': {
            'lower': max(0, int(lower_bound)),
            'upper': max(0, int(upper_bound))
        },
        'modelType': 'xgboost'
    }


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'prophet_available': PROPHET_AVAILABLE,
        'xgboost_available': XGBOOST_AVAILABLE
    })


@app.route('/api/forecast', methods=['POST'])
def generate_forecast():
    """Generate demand forecast using AI models"""
    try:
        data = request.get_json()
        
        region_id = data.get('regionId')
        region_code = data.get('regionCode')
        target_date = data.get('targetDate')
        model_type = data.get('modelType', 'prophet').lower()
        historical_data = data.get('historicalData')
        
        if not target_date:
            return jsonify({'error': 'targetDate is required'}), 400
        
        # Use provided historical data or generate sample data
        if historical_data and len(historical_data) > 0:
            df = pd.DataFrame(historical_data)
            df['date'] = pd.to_datetime(df['date'])
            df = df.sort_values('date')
        else:
            # Generate sample data for demonstration
            df = generate_sample_historical_data()
        
        # Ensure we have enough data
        if len(df) < 7:
            return jsonify({'error': 'Insufficient historical data. Need at least 7 data points.'}), 400
        
        # Generate forecast based on model type
        if model_type == 'prophet':
            if not PROPHET_AVAILABLE:
                return jsonify({'error': 'Prophet model is not available'}), 400
            result = forecast_with_prophet(df, target_date)
        elif model_type == 'xgboost':
            if not XGBOOST_AVAILABLE:
                return jsonify({'error': 'XGBoost model is not available'}), 400
            result = forecast_with_xgboost(df, target_date)
        else:
            return jsonify({'error': f'Unknown model type: {model_type}'}), 400
        
        # Add additional metadata
        result['regionId'] = region_id
        result['regionCode'] = region_code
        result['targetDate'] = target_date
        result['forecastDate'] = datetime.now().isoformat()
        result['features'] = {
            'historicalAverage': float(df['demand'].mean()),
            'historicalStd': float(df['demand'].std()),
            'dataPoints': len(df)
        }
        
        return jsonify(result), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/models', methods=['GET'])
def list_models():
    """List available forecasting models"""
    return jsonify({
        'models': [
            {
                'name': 'prophet',
                'available': PROPHET_AVAILABLE,
                'description': 'Facebook Prophet for time series forecasting'
            },
            {
                'name': 'xgboost',
                'available': XGBOOST_AVAILABLE,
                'description': 'XGBoost gradient boosting for demand forecasting'
            }
        ]
    })


if __name__ == '__main__':
    print(f"Starting AI Service on port {PORT}")
    print(f"Prophet available: {PROPHET_AVAILABLE}")
    print(f"XGBoost available: {XGBOOST_AVAILABLE}")
    app.run(host="0.0.0.0", port=5050, debug=True)

