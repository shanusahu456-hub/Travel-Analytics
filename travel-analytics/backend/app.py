from flask import Flask, jsonify, request
from flask_cors import CORS
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import math
import random

app = Flask(__name__)
CORS(app)

# -------- COUNTRIES (25 DESTINATIONS) --------
countries = [
    "India", "USA", "Dubai", "Bali", "Thailand", 
    "Singapore", "Malaysia", "Japan", "South Korea", "Australia",
    "New Zealand", "France", "Italy", "Spain", "Greece",
    "Turkey", "Egypt", "Morocco", "South Africa", "Kenya",
    "Brazil", "Argentina", "Mexico", "Canada", "United Kingdom"
]

# -------- USERS (450+ UNIQUE USERS) --------
first_names = [
    "James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles",
    "Mary", "Patricia", "Jennifer", "Linda", "Elizabeth", "Barbara", "Susan", "Jessica", "Sarah", "Karen",
    "Daniel", "Matthew", "Anthony", "Mark", "Donald", "Steven", "Paul", "Andrew", "Joshua", "Kenneth",
    "Nancy", "Betty", "Margaret", "Sandra", "Ashley", "Kimberly", "Emily", "Donna", "Michelle", "Carol",
    "Christopher", "Brian", "Kevin", "George", "Edward", "Ronald", "Timothy", "Jason", "Jeffrey", "Ryan",
    "Laura", "Rebecca", "Sharon", "Cynthia", "Kathleen", "Amy", "Angela", "Melissa", "Brenda", "Pamela",
    "Eric", "Jacob", "Nicholas", "Gary", "Stephen", "Jonathan", "Larry", "Justin", "Scott", "Brandon",
    "Stephanie", "Catherine", "Nicole", "Samantha", "Christine", "Deborah", "Rachel", "Janet", "Emma", "Carolyn",
    "Alexander", "Benjamin", "Jack", "Samuel", "Logan", "Mason", "Ethan", "Noah", "Lucas", "Aiden",
    "Olivia", "Sophia", "Isabella", "Mia", "Charlotte", "Amelia", "Harper", "Evelyn", "Abigail", "Emily"
]

last_names = [
    "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
    "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
    "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson",
    "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores",
    "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts",
    "Gomez", "Phillips", "Evans", "Turner", "Diaz", "Parker", "Cruz", "Edwards", "Collins", "Reyes",
    "Stewart", "Morris", "Morales", "Murphy", "Cook", "Rogers", "Gutierrez", "Ortiz", "Morgan", "Cooper",
    "Peterson", "Bailey", "Reed", "Kelly", "Howard", "Ramos", "Kim", "Cox", "Ward", "Richardson",
    "Watson", "Brooks", "Chavez", "Wood", "James", "Bennett", "Gray", "Mendoza", "Ruiz", "Hughes",
    "Price", "Alvarez", "Castillo", "Sanders", "Patel", "Myers", "Long", "Ross", "Foster", "Jimenez"
]

# Generate 450+ unique users
users = []
for i in range(500):
    first = random.choice(first_names)
    last = random.choice(last_names)
    users.append(f"{first} {last}")

# -------- GENERATE DATA --------
def generate_data():
    base = datetime(2020, 1, 1)
    data = []

    for i in range(2000):
        date = base + timedelta(days=i)

        growth = i * 2.5
        seasonal = 900 * math.sin(2 * math.pi * i / 365)

        for country in countries:
            # Different base traffic for different countries
            country_multiplier = {
                "India": 1.5, "USA": 1.4, "Dubai": 1.3, "Bali": 1.2, "Thailand": 1.3,
                "Singapore": 1.1, "Malaysia": 1.0, "Japan": 1.2, "South Korea": 1.1, "Australia": 1.0,
                "New Zealand": 0.9, "France": 1.3, "Italy": 1.2, "Spain": 1.1, "Greece": 1.0,
                "Turkey": 1.0, "Egypt": 0.9, "Morocco": 0.8, "South Africa": 0.9, "Kenya": 0.8,
                "Brazil": 1.0, "Argentina": 0.9, "Mexico": 1.1, "Canada": 1.0, "United Kingdom": 1.2
            }.get(country, 1.0)
            
            visitors = int((2500 + growth + seasonal) * country_multiplier + random.randint(-300, 300))
            visitors = max(visitors, 500)

            # Varying conversion rates by destination
            base_conversion = random.uniform(0.05, 0.12)
            conversion = base_conversion * country_multiplier * 0.8
            bookings = int(visitors * conversion)

            # Different price ranges for different destinations
            price_ranges = {
                "India": (3000, 7000), "USA": (8000, 15000), "Dubai": (10000, 20000),
                "Bali": (4000, 8000), "Thailand": (3500, 7500), "Singapore": (7000, 12000),
                "Malaysia": (3500, 7000), "Japan": (9000, 16000), "South Korea": (6000, 11000),
                "Australia": (10000, 18000), "New Zealand": (9000, 16000), "France": (8000, 14000),
                "Italy": (7000, 13000), "Spain": (6000, 11000), "Greece": (5000, 10000),
                "Turkey": (4000, 8000), "Egypt": (4500, 8500), "Morocco": (4000, 7500),
                "South Africa": (7000, 12000), "Kenya": (6000, 11000), "Brazil": (6000, 10000),
                "Argentina": (5500, 9500), "Mexico": (5000, 9000), "Canada": (8000, 14000),
                "United Kingdom": (9000, 15000)
            }
            
            price_min, price_max = price_ranges.get(country, (3500, 9000))
            price = random.randint(price_min, price_max)
            revenue = bookings * price

            data.append({
                "date": date.strftime("%Y-%m-%d"),
                "country": country,
                "visitors": visitors,
                "bookings": bookings,
                "revenue": revenue
            })

    return pd.DataFrame(data)

df = generate_data()

# -------- LOGIN API --------
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email", "")
    password = data.get("password", "")
    
    if email == "admin@travel.com" and password == "admin123":
        return jsonify({"success": True, "message": "Login successful"})
    else:
        return jsonify({"success": False, "message": "Invalid credentials"}), 401

# -------- DASHBOARD API (COMPREHENSIVE) --------
@app.route("/dashboard")
def dashboard():
    start = request.args.get("start")
    end = request.args.get("end")
    country = request.args.get("country", "All")
    
    temp = df.copy()
    
    if country != "All":
        temp = temp[temp["country"] == country]
    
    if start and end:
        temp = temp[(temp["date"] >= start) & (temp["date"] <= end)]
    
    # KPIs
    total_visitors = int(temp["visitors"].sum())
    total_bookings = int(temp["bookings"].sum())
    total_revenue = int(temp["revenue"].sum())
    conversion_rate = round((total_bookings / total_visitors * 100), 2) if total_visitors else 0
    active_users_today = int(temp.tail(1)["visitors"].sum()) if len(temp) > 0 else 0
    
    # Trend data
    trend = temp.groupby("date").agg({
        "visitors": "sum",
        "bookings": "sum",
        "revenue": "sum"
    }).reset_index()
    trend_data = trend.to_dict("records")
    
    # Top destinations
    top_dest = temp.groupby("country").agg({
        "bookings": "sum",
        "revenue": "sum"
    }).reset_index()
    top_dest = top_dest.sort_values("revenue", ascending=False).head(5)
    top_destinations = top_dest.to_dict("records")
    for dest in top_destinations:
        dest["destination"] = dest.pop("country")
        dest["bookings"] = int(dest["bookings"])
        dest["revenue"] = int(dest["revenue"])
    
    # Traffic sources (simulated)
    traffic_sources = [
        {"name": "Organic", "value": int(total_visitors * 0.40)},
        {"name": "Direct", "value": int(total_visitors * 0.30)},
        {"name": "Social", "value": int(total_visitors * 0.20)},
        {"name": "Paid", "value": int(total_visitors * 0.10)}
    ]
    
    # Payment methods (simulated distribution)
    payment_methods = [
        {"name": "💳 Visa", "value": int(total_bookings * 0.35)},
        {"name": "💳 Mastercard", "value": int(total_bookings * 0.28)},
        {"name": "💳 Amex", "value": int(total_bookings * 0.15)},
        {"name": "📱 UPI", "value": int(total_bookings * 0.12)},
        {"name": "💰 Debit Card", "value": int(total_bookings * 0.07)},
        {"name": "🏦 Net Banking", "value": int(total_bookings * 0.03)}
    ]
    
    # Recent bookings (simulate)
    recent_bookings = []
    sample_data = temp.tail(10)
    names = ["John Doe", "Jane Smith", "Mike Johnson", "Sarah Williams", "David Brown", 
             "Emma Davis", "Chris Wilson", "Lisa Anderson", "Tom Martinez", "Amy Taylor"]
    statuses = ["Confirmed", "Confirmed", "Confirmed", "Pending"]
    
    for idx, (_, row) in enumerate(sample_data.iterrows()):
        recent_bookings.append({
            "user": names[idx % len(names)],
            "destination": row["country"],
            "amount": int(row["revenue"] / row["bookings"]) if row["bookings"] > 0 else 0,
            "status": random.choice(statuses),
            "date": row["date"]
        })
    
    # AI Insights
    insights = []
    
    # Insight 1: Weekly growth
    if len(temp) >= 14:
        this_week = temp.tail(7)["bookings"].sum()
        last_week = temp.tail(14).head(7)["bookings"].sum()
        if this_week > last_week:
            growth = round(((this_week - last_week) / last_week * 100), 0)
            insights.append(f"📈 Bookings increased {int(growth)}% this week")
        elif this_week < last_week:
            decline = round(((last_week - this_week) / last_week * 100), 0)
            insights.append(f"📉 Bookings decreased {int(decline)}% this week")
    
    # Insight 2: Top destination
    if len(top_destinations) > 0:
        top = top_destinations[0]
        insights.append(f"🏆 {top['destination']} is the top destination")
    
    # Insight 3: Conversion rate
    avg_conversion = (df["bookings"].sum() / df["visitors"].sum() * 100)
    if conversion_rate < avg_conversion * 0.9:
        insights.append(f"⚠️ Conversion rate dropped today ({conversion_rate}% vs avg {round(avg_conversion, 1)}%)")
    elif conversion_rate > avg_conversion * 1.1:
        insights.append(f"✨ Conversion rate improved today ({conversion_rate}%)")
    
    # Insight 4: Revenue milestone
    if total_revenue > 5000000:
        insights.append(f"💰 Revenue milestone: ${total_revenue//1000000}M achieved!")
    
    return jsonify({
        "total_visitors": total_visitors,
        "total_bookings": total_bookings,
        "total_revenue": total_revenue,
        "conversion_rate": conversion_rate,
        "active_users_today": active_users_today,
        "trend": trend_data,
        "top_destinations": top_destinations,
        "traffic_sources": traffic_sources,
        "payment_methods": payment_methods,
        "recent_bookings": recent_bookings,
        "insights": insights
    })

# -------- FILTER API --------
@app.route("/filter")
def filter_data():
    start = request.args.get("start")
    end = request.args.get("end")
    country = request.args.get("country", "All")

    temp = df.copy()

    if start and end:
        temp = temp[(temp["date"] >= start) & (temp["date"] <= end)]

    if country != "All":
        temp = temp[temp["country"] == country]

    visitors = temp["visitors"].sum()
    bookings = temp["bookings"].sum()
    revenue = temp["revenue"].sum()

    # Group by date for trend chart
    trend = temp.groupby("date").agg({
        "visitors": "sum",
        "bookings": "sum",
        "revenue": "sum"
    }).reset_index()
    
    trend_data = trend.to_dict("records")

    return jsonify({
        "visitors": int(visitors),
        "bookings": int(bookings),
        "revenue": int(revenue),
        "aov": int(revenue / bookings) if bookings else 0,
        "conversion": round((bookings / visitors) * 100, 2) if visitors else 0,
        "trend": trend_data
    })

# -------- TRAFFIC API --------
@app.route("/traffic")
def traffic():
    start = request.args.get("start")
    end = request.args.get("end")
    country = request.args.get("country", "All")
    
    temp = df.copy()
    
    if start and end:
        temp = temp[(temp["date"] >= start) & (temp["date"] <= end)]
    
    if country != "All":
        temp = temp[temp["country"] == country]
    
    # Calculate metrics
    total_visitors = int(temp["visitors"].sum())
    total_bookings = int(temp["bookings"].sum())
    
    # Unique visitors (simulate ~70% of total)
    unique_visitors = int(total_visitors * 0.7)
    
    # Page views (simulate 2.5 pages per visitor)
    page_views = int(total_visitors * 2.5)
    
    # Bounce rate (simulate between 35-45%)
    bounce_rate = round(38 + random.uniform(-3, 7), 2)
    
    # Average session duration in seconds (simulate 3-5 minutes)
    avg_session_duration = int(180 + random.randint(0, 120))
    
    # Visitors by country
    country_data = temp.groupby("country")["visitors"].sum().to_dict()
    visitors_by_country = [
        {"country": k, "visitors": int(v)} 
        for k, v in sorted(country_data.items(), key=lambda x: x[1], reverse=True)
    ]
    
    # Traffic trend by date
    trend = temp.groupby("date").agg({
        "visitors": "sum",
        "bookings": "sum"
    }).reset_index()
    trend_data = trend.to_dict("records")
    
    return jsonify({
        "total_visitors": total_visitors,
        "unique_visitors": unique_visitors,
        "page_views": page_views,
        "bounce_rate": bounce_rate,
        "avg_session_duration": avg_session_duration,
        "visitors_by_country": visitors_by_country,
        "trend": trend_data
    })

# -------- REVENUE API (WITH AI PREDICTION) --------
@app.route("/revenue")
def revenue():
    from sklearn.linear_model import LinearRegression
    
    start = request.args.get("start")
    end = request.args.get("end")
    country = request.args.get("country", "All")
    mode = request.args.get("mode", "history")  # history or forecast
    
    temp = df.copy()
    
    if country != "All":
        temp = temp[temp["country"] == country]
    
    # Historical data
    if mode == "history":
        if start and end:
            temp = temp[(temp["date"] >= start) & (temp["date"] <= end)]
        
        # Calculate metrics
        total_revenue = int(temp["revenue"].sum())
        total_bookings = int(temp["bookings"].sum())
        total_visitors = int(temp["visitors"].sum())
        
        # AOV and RPU
        aov = int(total_revenue / total_bookings) if total_bookings else 0
        rpu = int(total_revenue / total_visitors) if total_visitors else 0
        
        # Revenue growth (compare with previous period)
        if start and end:
            start_date = datetime.strptime(start, "%Y-%m-%d")
            end_date = datetime.strptime(end, "%Y-%m-%d")
            period_days = (end_date - start_date).days
            
            prev_start = (start_date - timedelta(days=period_days)).strftime("%Y-%m-%d")
            prev_end = start
            
            prev_data = df.copy()
            if country != "All":
                prev_data = prev_data[prev_data["country"] == country]
            prev_data = prev_data[(prev_data["date"] >= prev_start) & (prev_data["date"] < prev_end)]
            prev_revenue = int(prev_data["revenue"].sum())
            
            revenue_growth = round(((total_revenue - prev_revenue) / prev_revenue * 100), 2) if prev_revenue else 0
        else:
            revenue_growth = 0
        
        # Revenue over time (daily)
        revenue_trend = temp.groupby("date").agg({
            "revenue": "sum",
            "bookings": "sum",
            "visitors": "sum"
        }).reset_index()
        revenue_trend_data = revenue_trend.to_dict("records")
        
        # Top earning destinations
        top_destinations = temp.groupby("country")["revenue"].sum().sort_values(ascending=False).head(5)
        top_destinations_data = [{"country": k, "revenue": int(v)} for k, v in top_destinations.items()]
        
        # Average booking value trend
        temp["booking_value"] = temp["revenue"] / temp["bookings"]
        avg_booking_trend = temp.groupby("date")["booking_value"].mean().reset_index()
        avg_booking_trend["booking_value"] = avg_booking_trend["booking_value"].fillna(0).astype(int)
        avg_booking_trend_data = avg_booking_trend.to_dict("records")
        
        # Highest value bookings (simulate top 5)
        highest_bookings = temp.nlargest(5, "revenue")[["date", "country", "revenue", "bookings"]].to_dict("records")
        
        # New vs Returning (simulate 60% new, 40% returning)
        new_customer_revenue = int(total_revenue * 0.6)
        returning_customer_revenue = int(total_revenue * 0.4)
        
        return jsonify({
            "total_revenue": total_revenue,
            "revenue_growth": revenue_growth,
            "aov": aov,
            "rpu": rpu,
            "revenue_trend": revenue_trend_data,
            "top_destinations": top_destinations_data,
            "avg_booking_trend": avg_booking_trend_data,
            "highest_bookings": highest_bookings,
            "new_customer_revenue": new_customer_revenue,
            "returning_customer_revenue": returning_customer_revenue,
            "prev_period_revenue": prev_revenue if start and end else 0
        })
    
    # AI Forecast mode
    else:
        temp = temp.reset_index(drop=True)
        temp["day"] = np.arange(len(temp))
        
        # Train model
        model = LinearRegression()
        model.fit(temp[["day"]], temp["revenue"])
        
        last_date = datetime.strptime(temp["date"].iloc[-1], "%Y-%m-%d")
        
        # Generate future predictions
        future_days = 365 * 2  # 2 years forecast
        future_index = np.arange(len(temp), len(temp) + future_days)
        predictions = model.predict(future_index.reshape(-1, 1))
        
        forecast_data = []
        for i in range(future_days):
            future_date = (last_date + timedelta(days=i+1)).strftime("%Y-%m-%d")
            revenue = int(max(predictions[i], 0))
            
            # Add seasonal variation
            season_factor = 1 + 0.2 * math.sin(2 * math.pi * i / 365)
            revenue = int(revenue * season_factor)
            
            bookings = int(revenue / 6000)  # avg booking value
            visitors = int(bookings * 12)  # conversion rate
            
            forecast_data.append({
                "date": future_date,
                "revenue": revenue,
                "bookings": bookings,
                "visitors": visitors
            })
        
        # Filter by date range if provided
        if start and end:
            forecast_data = [d for d in forecast_data if start <= d["date"] <= end]
        
        # Calculate forecast metrics
        total_forecast_revenue = sum(d["revenue"] for d in forecast_data)
        total_forecast_bookings = sum(d["bookings"] for d in forecast_data)
        
        return jsonify({
            "total_revenue": int(total_forecast_revenue),
            "revenue_growth": 15.5,  # Predicted growth
            "aov": int(total_forecast_revenue / total_forecast_bookings) if total_forecast_bookings else 0,
            "rpu": 0,
            "revenue_trend": forecast_data,
            "top_destinations": [],
            "avg_booking_trend": [],
            "highest_bookings": [],
            "new_customer_revenue": 0,
            "returning_customer_revenue": 0,
            "prev_period_revenue": 0
        })

# -------- FORECAST ENHANCED API (WITH SIMULATIONS) --------
@app.route("/forecast-enhanced")
def forecast_enhanced():
    from sklearn.linear_model import LinearRegression
    
    days = int(request.args.get("days", 30))
    country = request.args.get("country", "All")
    traffic_sim = float(request.args.get("traffic_sim", 0))
    price_sim = float(request.args.get("price_sim", 0))
    
    temp = df.copy()
    
    if country != "All":
        temp = temp[temp["country"] == country]
    
    # Prepare data for ML
    temp = temp.reset_index(drop=True)
    temp["day"] = np.arange(len(temp))
    
    # Train models
    visitor_model = LinearRegression()
    booking_model = LinearRegression()
    revenue_model = LinearRegression()
    
    visitor_model.fit(temp[["day"]], temp["visitors"])
    booking_model.fit(temp[["day"]], temp["bookings"])
    revenue_model.fit(temp[["day"]], temp["revenue"])
    
    last_date = datetime.strptime(temp["date"].iloc[-1], "%Y-%m-%d")
    # Today marker should be at the end of historical data (where predictions start)
    today_date = last_date.strftime("%Y-%m-%d")
    
    # Current metrics (last 30 days average)
    current_visitors = int(temp.tail(30)["visitors"].mean())
    current_bookings = int(temp.tail(30)["bookings"].mean())
    current_revenue = int(temp.tail(30)["revenue"].mean())
    current_conversion = round((current_bookings / current_visitors * 100), 2) if current_visitors else 0
    current_aov = int(current_revenue / current_bookings) if current_bookings else 0
    
    # Generate predictions
    future_index = np.arange(len(temp), len(temp) + days)
    
    visitor_pred = visitor_model.predict(future_index.reshape(-1, 1))
    booking_pred = booking_model.predict(future_index.reshape(-1, 1))
    revenue_pred = revenue_model.predict(future_index.reshape(-1, 1))
    
    # Forecasted metrics (average of prediction period)
    forecasted_visitors = int(visitor_pred.mean())
    forecasted_bookings = int(booking_pred.mean())
    forecasted_revenue = int(revenue_pred.mean())
    predicted_conversion = round((forecasted_bookings / forecasted_visitors * 100), 2) if forecasted_visitors else 0
    predicted_aov = int(forecasted_revenue / forecasted_bookings) if forecasted_bookings else 0
    
    # Calculate changes
    visitors_change = round(((forecasted_visitors - current_visitors) / current_visitors * 100), 2) if current_visitors else 0
    bookings_change = round(((forecasted_bookings - current_bookings) / current_bookings * 100), 2) if current_bookings else 0
    revenue_change = round(((forecasted_revenue - current_revenue) / current_revenue * 100), 2) if current_revenue else 0
    conversion_change = round((predicted_conversion - current_conversion), 2)
    aov_change = round(((predicted_aov - current_aov) / current_aov * 100), 2) if current_aov else 0
    
    # Historical data (last 30 days)
    historical_data = temp.tail(30)[["date", "visitors", "bookings", "revenue"]].to_dict("records")
    
    # Forecast data
    forecast_data = []
    for i in range(days):
        future_date = (last_date + timedelta(days=i+1)).strftime("%Y-%m-%d")
        
        # Add seasonal variation
        season_factor = 1 + 0.3 * math.sin(2 * math.pi * i / 365)
        
        visitors = int(max(visitor_pred[i] * season_factor, 0))
        bookings = int(max(booking_pred[i] * season_factor, 0))
        revenue = int(max(revenue_pred[i] * season_factor, 0))
        
        forecast_data.append({
            "date": future_date,
            "visitors": visitors,
            "bookings": bookings,
            "revenue": revenue
        })
    
    # Demand periods
    demand_periods = []
    for i in range(0, days, 7):
        week_data = forecast_data[i:min(i+7, days)]
        avg_visitors = sum(d["visitors"] for d in week_data) / len(week_data)
        
        start_date = week_data[0]["date"]
        end_date = week_data[-1]["date"]
        
        if avg_visitors > forecasted_visitors * 1.2:
            demand_periods.append({
                "period": f"{start_date} to {end_date}",
                "level": "High",
                "description": "High traffic expected - peak demand period"
            })
        elif avg_visitors < forecasted_visitors * 0.8:
            demand_periods.append({
                "period": f"{start_date} to {end_date}",
                "level": "Low",
                "description": "Low demand - off-season period"
            })
        else:
            demand_periods.append({
                "period": f"{start_date} to {end_date}",
                "level": "Medium",
                "description": "Moderate traffic expected"
            })
    
    # AI Insights
    insights = []
    
    if revenue_change > 10:
        insights.append(f"📈 Revenue expected to grow {round(revenue_change)}% in next {days} days")
    elif revenue_change < -10:
        insights.append(f"📉 Revenue may decline {abs(round(revenue_change))}% - consider promotions")
    
    if bookings_change < -5:
        insights.append(f"⚠️ Bookings may drop in off-season - run targeted campaigns")
    
    if predicted_aov > current_aov * 1.1:
        insights.append(f"⭐ Premium packages will dominate revenue (AOV: ${predicted_aov})")
    
    if predicted_conversion > current_conversion:
        insights.append(f"✨ Conversion rate improving to {predicted_conversion}%")
    
    # Check for high demand periods
    high_demand_count = len([p for p in demand_periods if p["level"] == "High"])
    if high_demand_count > 0:
        insights.append(f"🔥 {high_demand_count} high-demand periods detected - optimize pricing")
    
    # Simulations
    sim_traffic_revenue = int(forecasted_revenue * (1 + traffic_sim / 100))
    
    # Price elasticity: -0.5 (if price increases 10%, demand decreases 5%)
    demand_factor = 1 - (price_sim / 100) * 0.5
    sim_price_bookings = int(forecasted_bookings * demand_factor)
    
    return jsonify({
        "current_visitors": current_visitors,
        "current_bookings": current_bookings,
        "current_revenue": current_revenue,
        "current_conversion": current_conversion,
        "current_aov": current_aov,
        "forecasted_visitors": forecasted_visitors,
        "forecasted_bookings": forecasted_bookings,
        "forecasted_revenue": forecasted_revenue,
        "predicted_conversion": predicted_conversion,
        "predicted_aov": predicted_aov,
        "visitors_change": visitors_change,
        "bookings_change": bookings_change,
        "revenue_change": revenue_change,
        "conversion_change": conversion_change,
        "aov_change": aov_change,
        "historical_data": historical_data,
        "forecast_data": forecast_data,
        "today_date": today_date,
        "demand_periods": demand_periods,
        "insights": insights,
        "sim_traffic_revenue": sim_traffic_revenue,
        "sim_price_bookings": sim_price_bookings
    })

# -------- FORECAST API (ENHANCED, NO REMOVAL) --------
@app.route("/forecast")
def forecast():
    from sklearn.linear_model import LinearRegression

    country = request.args.get("country", "All")
    start = request.args.get("start")
    end = request.args.get("end")

    temp = df.copy()

    if country != "All":
        temp = temp[temp["country"] == country]

    temp = temp.reset_index(drop=True)
    temp["day"] = np.arange(len(temp))

    model = LinearRegression()
    model.fit(temp[["day"]], temp["revenue"])

    last_date = datetime.strptime(temp["date"].iloc[-1], "%Y-%m-%d")

    # -------- GENERATE FUTURE --------
    total_days = 365 * 5
    future_index = np.arange(len(temp), len(temp) + total_days)
    predictions = model.predict(future_index.reshape(-1, 1))

    result = []

    for i in range(total_days):
        future_date = (last_date + timedelta(days=i+1)).strftime("%Y-%m-%d")

        revenue = int(max(predictions[i], 0))
        season_factor = 0.8 + (i % 30) / 100  # small fluctuation

        visitors = int((revenue / 50) * season_factor)

        conversion_rate = 0.05 + (i % 20) / 200  # 5% → 15% variation
        bookings = int(visitors * conversion_rate)

        result.append({
            "date": future_date,
            "revenue": revenue,
            "visitors": visitors,
            "bookings": bookings
        })

    # -------- FILTER BY DATE --------
    if start and end:
        result = [d for d in result if start <= d["date"] <= end]

    # -------- KPI --------
    total_visitors = sum(d["visitors"] for d in result)
    total_bookings = sum(d["bookings"] for d in result)
    total_revenue = sum(d["revenue"] for d in result)

    aov = int(total_revenue / total_bookings) if total_bookings else 0
    conversion = round((total_bookings / total_visitors) * 100, 2) if total_visitors else 0

    return jsonify({
        "trend": result,
        "kpi": {
            "visitors": total_visitors,
            "bookings": total_bookings,
            "revenue": total_revenue,
            "aov": aov,
            "conversion": conversion
        }
    })

# -------- HISTORY API (WITH ANALYTICS & INSIGHTS) --------
@app.route("/history")
def history():
    start = request.args.get("start")
    end = request.args.get("end")
    country = request.args.get("country", "All")
    view = request.args.get("view", "daily")  # daily, weekly, monthly
    
    temp = df.copy()
    
    if country != "All":
        temp = temp[temp["country"] == country]
    
    if start and end:
        temp = temp[(temp["date"] >= start) & (temp["date"] <= end)]
    
    # Date-wise data based on view
    if view == "monthly":
        temp["period"] = pd.to_datetime(temp["date"]).dt.to_period("M").astype(str)
    elif view == "weekly":
        temp["period"] = pd.to_datetime(temp["date"]).dt.to_period("W").astype(str)
    else:
        temp["period"] = temp["date"]
    
    # Aggregate data
    period_data = temp.groupby("period").agg({
        "visitors": "sum",
        "bookings": "sum",
        "revenue": "sum"
    }).reset_index()
    
    period_data["conversion_rate"] = round((period_data["bookings"] / period_data["visitors"]) * 100, 2)
    period_data_list = period_data.to_dict("records")
    
    # This month vs last month comparison (use last available date in dataset)
    last_date = pd.to_datetime(temp["date"].max())
    this_month_start = last_date.replace(day=1).strftime("%Y-%m-%d")
    last_month_start = (last_date.replace(day=1) - timedelta(days=1)).replace(day=1).strftime("%Y-%m-%d")
    last_month_end = (last_date.replace(day=1) - timedelta(days=1)).strftime("%Y-%m-%d")
    
    this_month_data = temp[(temp["date"] >= this_month_start) & (temp["date"] <= last_date.strftime("%Y-%m-%d"))]
    last_month_data = temp[(temp["date"] >= last_month_start) & (temp["date"] <= last_month_end)]
    
    this_month_revenue = int(this_month_data["revenue"].sum())
    last_month_revenue = int(last_month_data["revenue"].sum())
    month_growth = round(((this_month_revenue - last_month_revenue) / last_month_revenue * 100), 2) if last_month_revenue else 0
    
    # This year vs last year (use last available year in dataset)
    this_year = last_date.year
    last_year = this_year - 1
    
    this_year_data = temp[pd.to_datetime(temp["date"]).dt.year == this_year]
    last_year_data = temp[pd.to_datetime(temp["date"]).dt.year == last_year]
    
    this_year_revenue = int(this_year_data["revenue"].sum())
    last_year_revenue = int(last_year_data["revenue"].sum())
    year_growth = round(((this_year_revenue - last_year_revenue) / last_year_revenue * 100), 2) if last_year_revenue else 0
    
    # Booking details (simulate package types and status)
    booking_details = []
    sample_bookings = temp.sample(min(50, len(temp))).copy()
    packages = ["Beach Paradise", "Mountain Trek", "City Explorer", "Cultural Tour", "Adventure Pack"]
    statuses = ["Completed", "Completed", "Completed", "Cancelled"]  # 75% completed
    
    for _, row in sample_bookings.iterrows():
        booking_details.append({
            "date": row["date"],
            "destination": row["country"],
            "package": random.choice(packages),
            "price": int(row["revenue"] / row["bookings"]) if row["bookings"] > 0 else 0,
            "status": random.choice(statuses)
        })
    
    # Monthly destination analysis
    temp["month"] = pd.to_datetime(temp["date"]).dt.strftime("%Y-%m")
    monthly_dest = temp.groupby(["month", "country"]).agg({
        "revenue": "sum",
        "bookings": "sum"
    }).reset_index()
    monthly_dest_list = monthly_dest.to_dict("records")
    
    # User trends (simulate returning vs new)
    user_trend = temp.groupby("date").agg({
        "visitors": "sum"
    }).reset_index()
    user_trend["new_users"] = (user_trend["visitors"] * 0.65).astype(int)
    user_trend["returning_users"] = (user_trend["visitors"] * 0.35).astype(int)
    user_trend_list = user_trend.to_dict("records")
    
    # Traffic growth trend
    traffic_growth = []
    for i in range(1, len(period_data)):
        prev_visitors = period_data.iloc[i-1]["visitors"]
        curr_visitors = period_data.iloc[i]["visitors"]
        growth = round(((curr_visitors - prev_visitors) / prev_visitors * 100), 2) if prev_visitors else 0
        traffic_growth.append({
            "period": period_data.iloc[i]["period"],
            "growth": growth
        })
    
    # Engagement trend (simulate engagement score)
    engagement_trend = []
    for _, row in period_data.iterrows():
        engagement_score = round((row["conversion_rate"] * 10 + random.uniform(-5, 5)), 2)
        engagement_trend.append({
            "period": row["period"],
            "engagement_score": max(0, min(100, engagement_score))
        })
    
    # AI-Generated Insights
    insights = []
    
    # Insight 1: Booking trends
    if len(period_data) >= 2:
        recent_bookings = period_data.tail(3)["bookings"].mean()
        older_bookings = period_data.head(3)["bookings"].mean()
        if recent_bookings > older_bookings * 1.2:
            growth_pct = round(((recent_bookings - older_bookings) / older_bookings * 100), 0)
            insights.append(f"📈 Bookings increased {int(growth_pct)}% in recent periods")
        elif recent_bookings < older_bookings * 0.8:
            decline_pct = round(((older_bookings - recent_bookings) / older_bookings * 100), 0)
            insights.append(f"📉 Bookings decreased {int(decline_pct)}% in recent periods")
    
    # Insight 2: Top destination
    top_dest = temp.groupby("country")["revenue"].sum().sort_values(ascending=False)
    if len(top_dest) > 0:
        top_country = top_dest.index[0]
        insights.append(f"🏆 {top_country} was the top destination with highest revenue")
    
    # Insight 3: Conversion rate analysis
    if len(period_data) >= 6:
        avg_conversion = period_data["conversion_rate"].mean()
        recent_conversion = period_data.tail(3)["conversion_rate"].mean()
        if recent_conversion < avg_conversion * 0.9:
            insights.append(f"⚠️ Conversion rate dropped recently (avg: {round(avg_conversion, 1)}%)")
        elif recent_conversion > avg_conversion * 1.1:
            insights.append(f"✨ Conversion rate improved recently (avg: {round(recent_conversion, 1)}%)")
    
    # Insight 4: Seasonal patterns
    temp["month_num"] = pd.to_datetime(temp["date"]).dt.month
    monthly_avg = temp.groupby("month_num")["bookings"].mean()
    if len(monthly_avg) > 0:
        peak_month = monthly_avg.idxmax()
        month_names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
        if peak_month <= 12:
            insights.append(f"🌟 {month_names[peak_month-1]} shows highest booking activity")
    
    # Insight 5: Revenue milestone
    total_revenue = int(temp["revenue"].sum())
    if total_revenue > 10000000:
        insights.append(f"💰 Total revenue crossed ${total_revenue//1000000}M milestone!")
    
    return jsonify({
        "period_data": period_data_list,
        "this_month_revenue": this_month_revenue,
        "last_month_revenue": last_month_revenue,
        "month_growth": month_growth,
        "this_year_revenue": this_year_revenue,
        "last_year_revenue": last_year_revenue,
        "year_growth": year_growth,
        "booking_details": booking_details,
        "monthly_destinations": monthly_dest_list,
        "user_trend": user_trend_list,
        "traffic_growth": traffic_growth,
        "engagement_trend": engagement_trend,
        "insights": insights
    })

# -------- AI PREDICTION API (ADVANCED FORECASTING & RECOMMENDATIONS) --------
@app.route("/ai-predict")
def ai_predict():
    from sklearn.linear_model import LinearRegression
    
    days = int(request.args.get("days", 30))  # 7, 30, 90, 365
    country = request.args.get("country", "All")
    
    temp = df.copy()
    
    if country != "All":
        temp = temp[temp["country"] == country]
    
    # Prepare data for ML
    temp = temp.reset_index(drop=True)
    temp["day"] = np.arange(len(temp))
    
    # Train models for different metrics
    visitor_model = LinearRegression()
    booking_model = LinearRegression()
    revenue_model = LinearRegression()
    
    visitor_model.fit(temp[["day"]], temp["visitors"])
    booking_model.fit(temp[["day"]], temp["bookings"])
    revenue_model.fit(temp[["day"]], temp["revenue"])
    
    last_date = datetime.strptime(temp["date"].iloc[-1], "%Y-%m-%d")
    
    # Generate predictions
    future_predictions = []
    future_index = np.arange(len(temp), len(temp) + days)
    
    visitor_pred = visitor_model.predict(future_index.reshape(-1, 1))
    booking_pred = booking_model.predict(future_index.reshape(-1, 1))
    revenue_pred = revenue_model.predict(future_index.reshape(-1, 1))
    
    # Calculate confidence intervals (simulate ±15%)
    for i in range(days):
        future_date = (last_date + timedelta(days=i+1)).strftime("%Y-%m-%d")
        
        # Add seasonal variation
        season_factor = 1 + 0.3 * math.sin(2 * math.pi * i / 365)
        
        visitors = int(max(visitor_pred[i] * season_factor, 0))
        bookings = int(max(booking_pred[i] * season_factor, 0))
        revenue = int(max(revenue_pred[i] * season_factor, 0))
        
        future_predictions.append({
            "date": future_date,
            "visitors": visitors,
            "bookings": bookings,
            "revenue": revenue,
            "visitors_lower": int(visitors * 0.85),
            "visitors_upper": int(visitors * 1.15),
            "bookings_lower": int(bookings * 0.85),
            "bookings_upper": int(bookings * 1.15),
            "revenue_lower": int(revenue * 0.85),
            "revenue_upper": int(revenue * 1.15)
        })
    
    # Actual vs Predicted (last 30 days actual + future predictions)
    actual_data = temp.tail(30)[["date", "visitors", "bookings", "revenue"]].to_dict("records")
    
    # Peak travel dates (top 5 predicted high-traffic days)
    peak_dates = sorted(future_predictions, key=lambda x: x["visitors"], reverse=True)[:5]
    peak_travel_dates = [{"date": p["date"], "visitors": p["visitors"]} for p in peak_dates]
    
    # High demand destinations (by country)
    destination_forecast = []
    for dest in countries:
        dest_data = df[df["country"] == dest].copy()
        dest_data = dest_data.reset_index(drop=True)
        dest_data["day"] = np.arange(len(dest_data))
        
        dest_model = LinearRegression()
        dest_model.fit(dest_data[["day"]], dest_data["bookings"])
        
        future_idx = np.arange(len(dest_data), len(dest_data) + days)
        dest_pred = dest_model.predict(future_idx.reshape(-1, 1))
        
        avg_bookings = int(dest_pred.mean())
        destination_forecast.append({
            "destination": dest,
            "predicted_bookings": avg_bookings,
            "demand_level": "High" if avg_bookings > 300 else "Medium" if avg_bookings > 150 else "Low"
        })
    
    destination_forecast = sorted(destination_forecast, key=lambda x: x["predicted_bookings"], reverse=True)
    
    # Expected booking surge periods
    surge_periods = []
    for i in range(0, len(future_predictions) - 7, 7):
        week_data = future_predictions[i:i+7]
        avg_bookings = sum(d["bookings"] for d in week_data) / 7
        
        if avg_bookings > 250:
            surge_periods.append({
                "start_date": week_data[0]["date"],
                "end_date": week_data[-1]["date"],
                "avg_bookings": int(avg_bookings),
                "surge_level": "High" if avg_bookings > 350 else "Medium"
            })
    
    # AI RECOMMENDATIONS
    recommendations = []
    
    # Price optimization recommendations
    for dest in destination_forecast[:3]:
        if dest["demand_level"] == "High":
            recommendations.append({
                "type": "pricing",
                "icon": "💰",
                "title": f"Increase prices for {dest['destination']}",
                "description": f"High demand predicted ({dest['predicted_bookings']} bookings). Increase prices by 15-20% to maximize revenue.",
                "priority": "High",
                "impact": "Revenue +25%"
            })
    
    # Marketing recommendations
    low_demand_dests = [d for d in destination_forecast if d["demand_level"] == "Low"]
    if low_demand_dests:
        dest = low_demand_dests[0]
        recommendations.append({
            "type": "marketing",
            "icon": "📢",
            "title": f"Run promotional campaigns for {dest['destination']}",
            "description": f"Low demand predicted. Launch targeted ads and offer 10-15% discounts to boost bookings.",
            "priority": "Medium",
            "impact": "Bookings +40%"
        })
    
    # Premium package recommendation
    avg_revenue = sum(p["revenue"] for p in future_predictions) / len(future_predictions)
    if avg_revenue > 500000:
        recommendations.append({
            "type": "product",
            "icon": "⭐",
            "title": "Focus on premium packages",
            "description": "High revenue potential detected. Promote luxury packages and exclusive experiences for higher margins.",
            "priority": "High",
            "impact": "Revenue +30%"
        })
    
    # Seasonal recommendation
    recommendations.append({
        "type": "seasonal",
        "icon": "🌟",
        "title": "Prepare for peak season",
        "description": f"Expected {len(surge_periods)} booking surge periods in next {days} days. Ensure adequate inventory and staff.",
        "priority": "High",
        "impact": "Satisfaction +20%"
    })
    
    # TRENDING DESTINATIONS
    trending_destinations = []
    for dest in countries:
        dest_recent = df[df["country"] == dest].tail(30)["bookings"].mean()
        dest_older = df[df["country"] == dest].head(30)["bookings"].mean()
        
        growth = ((dest_recent - dest_older) / dest_older * 100) if dest_older else 0
        
        if growth > 10:
            trending_destinations.append({
                "destination": dest,
                "growth": round(growth, 1),
                "trend": "📈 Rising"
            })
    
    trending_destinations = sorted(trending_destinations, key=lambda x: x["growth"], reverse=True)[:3]
    
    # PRICE OPTIMIZATION
    price_scenarios = []
    base_price = 6000
    
    for price_change in [-20, -10, 0, 10, 20]:
        new_price = base_price * (1 + price_change / 100)
        # Simulate demand elasticity
        demand_factor = 1 - (price_change / 100) * 0.5
        
        estimated_bookings = int(sum(p["bookings"] for p in future_predictions) * demand_factor)
        estimated_revenue = int(estimated_bookings * new_price)
        
        price_scenarios.append({
            "price": int(new_price),
            "price_change": f"{price_change:+d}%",
            "estimated_bookings": estimated_bookings,
            "estimated_revenue": estimated_revenue
        })
    
    # ANOMALY DETECTION
    anomalies = []
    
    # Detect booking drops
    recent_bookings = temp.tail(7)["bookings"].mean()
    older_bookings = temp.tail(30).head(7)["bookings"].mean()
    
    if recent_bookings < older_bookings * 0.7:
        drop_pct = round(((older_bookings - recent_bookings) / older_bookings * 100), 1)
        anomalies.append({
            "type": "warning",
            "icon": "⚠️",
            "title": "Sudden drop in bookings detected",
            "description": f"Bookings decreased by {drop_pct}% in last 7 days. Investigate potential issues.",
            "severity": "High"
        })
    
    # Detect traffic spikes
    recent_visitors = temp.tail(7)["visitors"].mean()
    older_visitors = temp.tail(30).head(7)["visitors"].mean()
    
    if recent_visitors > older_visitors * 1.3:
        spike_pct = round(((recent_visitors - older_visitors) / older_visitors * 100), 1)
        anomalies.append({
            "type": "info",
            "icon": "📊",
            "title": "Traffic spike detected",
            "description": f"Visitor traffic increased by {spike_pct}% in last 7 days. Great opportunity to convert!",
            "severity": "Medium"
        })
    
    # Detect conversion anomalies
    recent_conversion = (temp.tail(7)["bookings"].sum() / temp.tail(7)["visitors"].sum()) * 100
    avg_conversion = (temp["bookings"].sum() / temp["visitors"].sum()) * 100
    
    if recent_conversion < avg_conversion * 0.8:
        anomalies.append({
            "type": "warning",
            "icon": "🔍",
            "title": "Conversion rate below normal",
            "description": f"Current: {recent_conversion:.1f}%, Average: {avg_conversion:.1f}%. Check user experience and pricing.",
            "severity": "Medium"
        })
    
    return jsonify({
        "future_predictions": future_predictions,
        "actual_data": actual_data,
        "peak_travel_dates": peak_travel_dates,
        "high_demand_destinations": destination_forecast,
        "surge_periods": surge_periods,
        "recommendations": recommendations,
        "trending_destinations": trending_destinations,
        "price_scenarios": price_scenarios,
        "anomalies": anomalies
    })

# -------- RUN --------
if __name__ == "__main__":
    app.run(debug=True)