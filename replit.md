# NOAA Climate Stations Application

## Overview
This is a web application that fetches climate station data from the NOAA Climate Data Online (CDO) API and displays it in a table format. The app retrieves all available weather stations from the NOAA API.

## Project Details
- **Created**: November 12, 2025
- **Technology Stack**: Vite + Vanilla JavaScript
- **API**: NOAA Climate Data Online (CDO) Web Services API v2
- **API Documentation**: https://www.ncdc.noaa.gov/cdo-web/webservices/v2

## Features
- Load all available NOAA climate stations with one click
- Display results in a formatted table with:
  - Station ID
  - Name
  - Latitude
  - Longitude
- Responsive design with gradient background
- Error handling for API failures and rate limits
- Loading indicator during API calls
- Automatic pagination to retrieve all stations (~27,000 total)
- Multiple API requests batched automatically with rate limiting
- 250ms delay between requests to respect API limits

## Project Structure
```
.
├── index.html          # Main HTML file with search form and results table
├── main.js             # JavaScript for API calls and DOM manipulation
├── style.css           # Styling with gradient background and responsive design
├── vite.config.js      # Vite configuration for Replit environment
├── package.json        # Node.js dependencies and scripts
└── replit.md          # Project documentation
```

## Development
- **Dev Server**: `npm run dev` - Runs on port 5000
- **Build**: `npm run build` - Creates production build
- **Preview**: `npm run preview` - Preview production build

## Deployment Configuration
- **Type**: Autoscale (static frontend)
- **Build Command**: `npm run build`
- **Run Command**: `npx vite preview --host 0.0.0.0`

## Replit Configuration
- Port 5000 is configured for web preview
- Host set to 0.0.0.0 for external access
- allowedHosts enabled to work with Replit's proxy
- VITE_NOAA_TOKEN secret required in Replit Secrets (Vite requires VITE_ prefix)

## API Configuration
The application uses the NOAA CDO Web Services API:
- **Base URL**: `https://www.ncei.noaa.gov/cdo-web/api/v2`
- **Endpoint**: `/stations`
- **Authentication**: Token-based (required)
- **Rate Limits**: 5 requests/second, 10,000 requests/day

### Getting a NOAA API Token
1. Visit: https://www.ncdc.noaa.gov/cdo-web/token
2. Enter your email address
3. Receive token instantly via email
4. Add token to Replit Secrets as `VITE_NOAA_TOKEN` (note: VITE_ prefix is required)

## User Guide
1. Click "Pobierz wszystkie stacje" (Load all stations) button
2. Wait for the data to load (may take 30-90 seconds for all ~27,000 stations)
3. View climate station information in the table below
4. Results show all available stations from the NOAA database
5. Data includes station ID, name, latitude, and longitude

## Technical Notes
- The app uses pagination to fetch all stations from NOAA API
- Each page contains up to 1000 stations
- Multiple API requests are made automatically until all data is retrieved
- 250ms delay between requests to respect NOAA rate limits (5 req/sec)
- Total of ~27 API calls to retrieve all stations
- Handles equatorial stations (latitude/longitude = 0) correctly
