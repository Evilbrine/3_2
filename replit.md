# NOAA Weather Stations Application

## Overview
This is a web application that fetches weather station data from the NOAA Climate Data Online (CDO) API and displays it in a table format. Users can search for weather stations by location name.

## Project Details
- **Created**: November 12, 2025
- **Technology Stack**: Vite + Vanilla JavaScript
- **API**: NOAA Climate Data Online (CDO) Web Services API v2
- **API Documentation**: https://www.ncdc.noaa.gov/cdo-web/webservices/v2

## Features
- Search weather stations by location name
- Display results in a formatted table with:
  - Station ID
  - Station Name
  - Latitude
  - Longitude
  - Elevation (meters)
  - Start Date (earliest data available)
  - End Date (latest data available)
- Responsive design with gradient background
- Error handling for invalid searches
- Loading indicator during API calls
- Client-side filtering of up to 1000 stations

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
- NOAA_TOKEN secret required in Replit Secrets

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
4. Add token to Replit Secrets as `NOAA_TOKEN`

## User Guide
1. Enter a location name in the search box (e.g., New York, Warsaw, London)
2. Click "Szukaj" (Search) button or press Enter
3. View weather station information in the table below
4. Results show up to 50 stations matching your search term
5. Data includes station coordinates, elevation, and data availability dates
