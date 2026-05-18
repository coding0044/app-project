# CIRO Setup Guide

Complete setup instructions for the Crisis Intelligence & Response Orchestrator platform.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Mobile App Setup](#mobile-app-setup)
4. [Web Dashboard Setup](#web-dashboard-setup)
5. [API Configuration](#api-configuration)
6. [Testing](#testing)
7. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software
- Node.js 18+ and npm
- MongoDB (local installation or MongoDB Atlas account)
- Git
- Expo CLI (for mobile development)
- Code editor (VS Code recommended)

### Optional Software
- Postman (for API testing)
- MongoDB Compass (for database management)

## Backend Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` file with your configuration:

```env
MONGODB_URI=mongodb://localhost:27017/ciro
PORT=5000
OPENWEATHER_API_KEY=your_api_key_here
GOOGLE_MAPS_API_KEY=your_api_key_here
GEMINI_API_KEY=your_api_key_here
FIREBASE_PROJECT_ID=your_project_id
```

### Step 3: Start MongoDB

**Local MongoDB:**
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongodb
# or
mongod
```

**MongoDB Atlas:**
- Create a free account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string
- Update `MONGODB_URI` in `.env`

### Step 4: Start Backend Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Backend will run on `http://localhost:5000`

### Step 5: Verify Backend

Test the backend is running:
```bash
curl http://localhost:5000/api/incidents
```

## Mobile App Setup

### Step 1: Install Expo CLI

```bash
npm install -g expo-cli
```

### Step 2: Install Dependencies

```bash
cd mobile-app
npm install
```

### Step 3: Configure Google Maps

Edit `mobile-app/app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-maps",
        {
          "googleMapsApiKey": "YOUR_GOOGLE_MAPS_API_KEY"
        }
      ]
    ]
  }
}
```

### Step 4: Start Development Server

```bash
npm start
```

### Step 5: Run on Device

**Option 1: Expo Go App (Recommended)**
1. Install Expo Go app on your phone (iOS/Android)
2. Scan QR code from terminal
3. App will load on your device

**Option 2: iOS Simulator**
```bash
npm run ios
```

**Option 3: Android Emulator**
```bash
npm run android
```

### Step 6: Configure Backend URL

In mobile app screens, update API URL if backend is not on localhost:

```javascript
const API_URL = 'http://YOUR_BACKEND_IP:5000/api';
```

## Web Dashboard Setup

### Step 1: Install Dependencies

```bash
cd web-dashboard
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

Dashboard will run on `http://localhost:3000`

### Step 3: Build for Production

```bash
npm run build
npm start
```

## API Configuration

### Get OpenWeather API Key

1. Sign up at https://openweathermap.org/api
2. Get free API key
3. Add to backend `.env` file

### Get Google Maps API Key

1. Go to Google Cloud Console
2. Create a project
3. Enable Maps JavaScript API and Maps SDK for Android/iOS
4. Create API key with restrictions
5. Add to backend `.env` and mobile app `app.json`

### Get Firebase Project ID

1. Create project at https://console.firebase.google.com
2. Get project ID
3. Add to backend `.env` file

## Testing

### Test Backend APIs

Using curl or Postman:

```bash
# Get all incidents
curl http://localhost:5000/api/incidents

# Create incident
curl -X POST http://localhost:5000/api/incidents \
  -H "Content-Type: application/json" \
  -d '{
    "type": "Flood",
    "location": "G-10 Islamabad",
    "description": "Heavy flooding reported",
    "severity": "High"
  }'

# Run simulation
curl -X POST http://localhost:5000/api/simulation \
  -H "Content-Type: application/json" \
  -d '{"incidentId": "incident_id_here"}'
```

### Test Mobile App

1. Open app on device
2. Navigate to Home screen
3. Check if incidents load
4. Submit a test report
5. View on Map screen
6. Check AI Decision panel
7. Run Simulation

### Test Web Dashboard

1. Open http://localhost:3000
2. Check dashboard loads
3. Verify incident cards display
4. Check agent logs
5. Test quick actions

## Troubleshooting

### Backend Issues

**MongoDB Connection Error**
```
MongoDB Error: connect ECONNREFUSED
```
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB credentials

**Port Already in Use**
```
Error: listen EADDRINUSE: address already in use
```
- Change PORT in `.env`
- Kill process using port 5000:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:5000 | xargs kill -9
  ```

### Mobile App Issues

**Metro Bundler Not Starting**
```bash
# Clear cache
npm start -- --clear
```

**Expo Go Can't Connect**
- Ensure device and computer on same network
- Check firewall settings
- Try using tunnel mode: Press 't' in Expo CLI

**Maps Not Showing**
- Verify Google Maps API key
- Check API key restrictions
- Ensure billing is enabled (free tier)

### Web Dashboard Issues

**Next.js Build Error**
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

**API Connection Refused**
- Ensure backend is running
- Check CORS settings in backend
- Verify API URL in dashboard

### General Issues

**Dependencies Not Installing**
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**TypeScript Errors**
```bash
# Install TypeScript types
npm install --save-dev @types/node @types/react @types/react-dom
```

## Production Deployment

### Backend (Heroku)

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create ciro-backend

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set PORT=5000
heroku config:set OPENWEATHER_API_KEY=your_key

# Deploy
git push heroku main
```

### Mobile App (Expo)

```bash
# Build for Android
expo build:android

# Build for iOS (requires Mac)
expo build:ios
```

### Web Dashboard (Vercel)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Additional Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)

## Support

For issues or questions:
1. Check this guide
2. Review README.md
3. Check GitHub issues
4. Contact development team

---

Happy building! 🚀
