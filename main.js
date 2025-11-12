const loadBtn = document.getElementById('loadBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const results = document.getElementById('results');
const tableBody = document.getElementById('tableBody');

const NOAA_API_BASE = 'https://www.ncei.noaa.gov/cdo-web/api/v2';

async function loadAllStations() {
    hideMessages();
    showLoading();

    try {
        let allStations = [];
        let offset = 1;
        const limit = 1000;
        let hasMore = true;

        while (hasMore) {
            const response = await fetch(`${NOAA_API_BASE}/stations?limit=${limit}&offset=${offset}`, {
                headers: {
                    'token': import.meta.env.VITE_NOAA_TOKEN || ''
                }
            });
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Błąd autoryzacji - sprawdź token VITE_NOAA_TOKEN');
                }
                if (response.status === 429) {
                    throw new Error('Przekroczono limit zapytań API. Spróbuj ponownie później.');
                }
                throw new Error(`Błąd podczas pobierania danych (${response.status})`);
            }

            const data = await response.json();
            
            if (!data.results || data.results.length === 0) {
                hasMore = false;
            } else {
                allStations = allStations.concat(data.results);
                
                if (data.metadata && data.metadata.resultset) {
                    const total = data.metadata.resultset.count;
                    hasMore = allStations.length < total;
                    offset += limit;
                } else {
                    hasMore = data.results.length === limit;
                    offset += limit;
                }
            }
            
            await new Promise(resolve => setTimeout(resolve, 250));
        }
        
        if (allStations.length === 0) {
            throw new Error('Nie znaleziono żadnych stacji');
        }
        
        displayResults(allStations);
    } catch (err) {
        showError(err.message || 'Wystąpił błąd podczas pobierania danych');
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
        const latitude = (station.latitude !== undefined && station.latitude !== null) 
            ? station.latitude.toFixed(4) 
            : 'N/A';
        const longitude = (station.longitude !== undefined && station.longitude !== null) 
            ? station.longitude.toFixed(4) 
            : 'N/A';

        row.innerHTML = `
            <td>${id}</td>
            <td>${name}</td>
            <td>${latitude}</td>
            <td>${longitude}</td>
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

loadBtn.addEventListener('click', () => {
    loadAllStations();
});
