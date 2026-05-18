# CIRO - Crisis Intelligence & Response Orchestrator

**AI Seekho Hackathon Winning Project**

An AI-powered emergency response platform that collects crisis signals from multiple sources, detects disasters in real-time, uses AI agents to reason and coordinate actions, simulates emergency response, and shows impact before vs after actions.

## 🚀 Features

### Core Capabilities
- **Multi-Source Signal Collection**: Social media, Weather APIs, Traffic APIs, Citizen reports
- **Real-Time Crisis Detection**: AI-powered classification with confidence scores
- **Intelligent Situation Analysis**: Combines weather, traffic, and social signals
- **Automated Action Planning**: Generates coordinated response plans
- **Response Simulation**: Simulates traffic rerouting, ambulance movement, alert delivery
- **Outcome Evaluation**: Shows before/after metrics and effectiveness scores

### AI Agents
1. **Signal Collection Agent**: Cleans text, detects location, extracts keywords (Urdu + English)
2. **Crisis Detection Agent**: NLP classification, clustering, severity assessment
3. **Situation Analysis Agent**: Combines data sources for risk assessment
4. **Action Planning Agent**: Creates response plans with priorities
5. **Simulation Agent**: Simulates response scenarios
6. **Outcome Evaluation Agent**: Evaluates effectiveness and improvements

### Supported Crisis Types
- Flood
- Fire
- Accident
- Traffic Blockage
- Heatwave
- Earthquake

## 📁 Project Structure

```
CIRO/
├── mobile-app/          # React Native Expo mobile application
├── web-dashboard/       # Next.js web dashboard
├── backend/            # Node.js Express backend
│   ├── agents/        # AI agent implementations
│   ├── routes/        # API routes
│   ├── services/      # External API integrations
│   ├── models/        # MongoDB models
│   └── simulations/   # Simulation logic
├── datasets/          # Demo data
├── docs/             # Documentation
└── README.md         # This file
```

## 🛠️ Tech Stack

### Mobile App
- **Framework**: React Native + Expo
- **Navigation**: React Navigation
- **Maps**: React Native Maps
- **Real-time**: Socket.IO Client
- **HTTP**: Axios

### Web Dashboard
- **Framework**: Next.js 13
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Real-time**: Socket.IO Client

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **Real-time**: Socket.IO
- **AI**: Custom AI Agents

### External APIs
- **Weather**: OpenWeather API
- **Maps**: Google Maps API
- **Notifications**: Firebase Cloud Messaging

## 📋 Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- Expo CLI (for mobile development)
- Google Maps API Key
- OpenWeather API Key (optional)

## 🚀 Installation

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

Backend runs on `http://localhost:5000`

### Mobile App Setup

```bash
cd mobile-app
npm install
npm start
```

Scan QR code with Expo Go app on mobile device.

### Web Dashboard Setup

```bash
cd web-dashboard
npm install
npm run dev
```

Dashboard runs on `http://localhost:3000`

## 🔧 Configuration

### Backend Environment Variables

Create `.env` file in backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/ciro
PORT=5000
OPENWEATHER_API_KEY=your_openweather_api_key
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
GEMINI_API_KEY=your_gemini_api_key
FIREBASE_PROJECT_ID=your_firebase_project_id
```

### Mobile App Configuration

Edit `mobile-app/app.json` to add your Google Maps API Key.

## 📱 Mobile App Screens

1. **Home Screen**: Live crisis alerts, severity levels, nearby incidents
2. **Report Crisis Screen**: Submit text, image, voice reports (Urdu + English)
3. **Live Crisis Map**: Google Maps with flood zones, ambulances, road blocks
4. **AI Decision Panel**: Agent reasoning, confidence %, decision explanations
5. **Simulation Screen**: Before/after traffic visualization, outcomes

## 💻 Web Dashboard Features

- **Crisis Map**: Real-time incident visualization
- **Agent Logs**: Live AI agent activity feed
- **Simulation**: Run and view response simulations
- **Admin Controls**: Manage incidents and alerts
- **Analytics**: Statistics and performance metrics

## 🔌 API Endpoints

### Incidents
- `GET /api/incidents` - Get all incidents
- `GET /api/incidents/active` - Get active incidents
- `GET /api/incidents/:id` - Get single incident
- `POST /api/incidents` - Create incident (runs AI analysis)
- `PUT /api/incidents/:id` - Update incident
- `DELETE /api/incidents/:id` - Delete incident

### Analysis
- `POST /api/analysis` - Run AI analysis on incident
- `GET /api/analysis/logs` - Get agent logs

### Simulation
- `POST /api/simulation` - Run response simulation

### Reports
- `POST /api/reports` - Submit crisis report
- `GET /api/reports/location/:location` - Get reports by location

### Alerts
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts` - Create alert
- `PUT /api/alerts/:id` - Update alert

## 🤖 AI Agent Workflow

```
User Report + Weather API + Traffic API
                ↓
        Signal Collection Agent
                ↓
        Crisis Detection Agent
                ↓
       Situation Analysis Agent
                ↓
         Action Planning Agent
                ↓
          Simulation Agent
                ↓
        Outcome Visualization
```

## 🌍 Urdu/English NLP Support

The system supports both Urdu and English inputs:

**English Examples:**
- "Flood in G-10"
- "Road blocked due to heavy rain"
- "Fire reported in Blue Area"

**Urdu Examples:**
- "G-10 mein pani bhar gaya"
- "gaariyan phans gayi"
- "aag lagi hai"

## 📊 Demo Data

Demo data is available in the `datasets/` directory:
- `demo-incidents.json` - Sample incidents
- `demo-logs.json` - Sample agent logs

## 🎯 Demo Scenario

### Step 1: Incoming Signals
- Social Post: "Flash flood in G-10"
- Weather: Heavy rainfall warning
- Traffic: Congestion spike

### Step 2: AI Agents Working
- Signal Agent processing
- Detection Agent classifying
- Planner Agent generating actions

### Step 3: Detected Crisis
- **Type**: Urban Flooding
- **Confidence**: 94%
- **Severity**: Critical

### Step 4: Action Plan Generated
✓ Dispatch rescue vehicles
✓ Redirect traffic
✓ Send public alerts
✓ Block flooded roads

### Step 5: Simulation
- Roads changing color
- Vehicles rerouting
- Alert popup
- Emergency ticket created

### Step 6: Outcome
- Traffic reduced by 45%
- 12 vehicles rescued
- ETA improved by 20 mins

## 🏆 Winning Features

1. **AI Agent Orchestration**: Clear visibility of agent reasoning
2. **Real-Time Simulation**: Before/after impact visualization
3. **Urdu NLP Support**: Local language processing
4. **Pakistan-Specific**: Real Islamabad locations
5. **Multi-Platform**: Mobile + Web dashboard
6. **Live Updates**: Socket.IO real-time communication

## 📈 Performance Metrics

The system tracks:
- Traffic reduction percentage
- Vehicles rescued
- Casualties prevented
- Response time improvement
- Economic impact
- Effectiveness score (0-100)

## 🔐 Security Considerations

- API keys should be stored in environment variables
- MongoDB connection should use authentication in production
- Socket.IO connections should be authenticated
- Rate limiting on API endpoints
- Input validation and sanitization

## 🚀 Deployment

### Backend (Heroku/Render)
```bash
# Set environment variables
# Deploy with git
git push heroku main
```

### Mobile App (Expo)
```bash
expo build:android
expo build:ios
```

### Web Dashboard (Vercel/Netlify)
```bash
vercel deploy
```

## 🤝 Contributing

This is a hackathon project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is created for the AI Seekho Hackathon.

## 👥 Team

AI Seekho Hackathon Team

## 🙏 Acknowledgments

- OpenWeather API for weather data
- Google Maps for mapping services
- Firebase for push notifications
- React Native and Next.js communities

## 📞 Support

For questions or issues, please open an issue in the repository.

---

**CIRO transforms reactive systems into intelligent coordinated emergency response.**
