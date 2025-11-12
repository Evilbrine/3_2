const stationInput = document.getElementById('stationInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const results = document.getElementById('results');
const tableBody = document.getElementById('tableBody');

const NOAA_API_BASE = 'https://www.ncei.noaa.gov/cdo-web/api/v2';

async function searchStations(location) {
    if (!location.trim()) {
        showError('Proszę wpisać nazwę lokalizacji');
        return;
    }

    hideMessages();
    showLoading();

    try {
        const response = await fetch(`${NOAA_API_BASE}/stations?limit=1000`, {
            headers: {
                'token': import.meta.env.NOAA_TOKEN || ''
            }
        });
        
        if (!response.ok) {
            if (response.status === 401) {
                throw new Error('Błąd autoryzacji - sprawdź token NOAA');
            }
            throw new Error(`Błąd podczas pobierania danych (${response.status})`);
        }

        const data = await response.json();
        
        if (!data.results || data.results.length === 0) {
            throw new Error('Nie znaleziono żadnych stacji');
        }
        
        const searchTerm = location.toLowerCase();
        const filteredStations = data.results.filter(station => 
            station.name && station.name.toLowerCase().includes(searchTerm)
        );
        
        if (filteredStations.length === 0) {
            throw new Error(`Nie znaleziono stacji zawierających "${location}"`);
        }
        
        displayResults(filteredStations.slice(0, 50));
    } catch (err) {
        showError(err.message || 'Wystąpił błąd podczas wyszukiwania');
    } finally {
        hideLoading();
    }
}

function displayResults(stations) {
    tableBody.innerHTML = '';

    stations.forEach(station => {
        const row = document.createElement('tr');
        
        const id = station.id || 'N/A';
        const name = station.name || 'N/A';
        const latitude = station.latitude ? station.latitude.toFixed(4) : 'N/A';
        const longitude = station.longitude ? station.longitude.toFixed(4) : 'N/A';
        const elevation = station.elevation ? station.elevation.toFixed(1) : 'N/A';
        const mindate = station.mindate || 'N/A';
        const maxdate = station.maxdate || 'N/A';

        row.innerHTML = `
            <td>${id}</td>
            <td>${name}</td>
            <td>${latitude}</td>
            <td>${longitude}</td>
            <td>${elevation}</td>
            <td>${mindate}</td>
            <td>${maxdate}</td>
        `;

        tableBody.appendChild(row);
    });

    results.style.display = 'block';
}

function showLoading() {
    loading.style.display = 'block';
}

function hideLoading() {
    loading.style.display = 'none';
}

function showError(message) {
    error.textContent = message;
    error.style.display = 'block';
    results.style.display = 'none';
}

function hideMessages() {
    error.style.display = 'none';
    results.style.display = 'none';
}

searchBtn.addEventListener('click', () => {
    searchStations(stationInput.value);
});

stationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchStations(stationInput.value);
    }
});
