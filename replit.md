# REST Countries API Application

## Overview
This is a web application that fetches country data from the REST Countries API and displays it in a table format. Users can search for countries by their capital city name.

## Project Details
- **Created**: November 12, 2025
- **Technology Stack**: Vite + Vanilla JavaScript
- **API**: REST Countries API (https://restcountries.com)

## Features
- Search countries by capital city
- Display results in a formatted table with:
  - Country Name
  - Capital
  - Population (formatted with thousands separators)
  - Region
  - Subregion
- Responsive design with gradient background
- Error handling for invalid searches
- Loading indicator during API calls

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

## API Usage
The application uses the REST Countries API endpoint:
- Endpoint: `https://restcountries.com/v3.1/capital/{capital_name}`
- Method: GET
- No authentication required

## User Guide
1. Enter a capital city name in the search box (e.g., Warsaw, London, Paris)
2. Click "Szukaj" (Search) button or press Enter
3. View country information in the table below
4. Results include country name, capital, population, region, and subregion
