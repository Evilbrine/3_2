const capitalInput = document.getElementById('capitalInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const results = document.getElementById('results');
const tableBody = document.getElementById('tableBody');

async function searchByCapital(capital) {
    if (!capital.trim()) {
        showError('Proszę wpisać nazwę stolicy');
        return;
    }

    hideMessages();
    showLoading();

    try {
        const response = await fetch(`https://restcountries.com/v3.1/capital/${encodeURIComponent(capital)}`);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('Nie znaleziono kraju z tą stolicą');
            }
            throw new Error('Błąd podczas pobierania danych');
        }

        const countries = await response.json();
        displayResults(countries);
    } catch (err) {
        showError(err.message || 'Wystąpił błąd podczas wyszukiwania');
    } finally {
        hideLoading();
    }
}

function displayResults(countries) {
    tableBody.innerHTML = '';

    countries.forEach(country => {
        const row = document.createElement('tr');
        
        const name = country.name?.common || 'N/A';
        const capital = country.capital?.[0] || 'N/A';
        const population = country.population ? country.population.toLocaleString('pl-PL') : 'N/A';
        const region = country.region || 'N/A';
        const subregion = country.subregion || 'N/A';

        row.innerHTML = `
            <td>${name}</td>
            <td>${capital}</td>
            <td>${population}</td>
            <td>${region}</td>
            <td>${subregion}</td>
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
    searchByCapital(capitalInput.value);
});

capitalInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchByCapital(capitalInput.value);
    }
});
