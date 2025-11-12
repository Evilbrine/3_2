document.addEventListener("DOMContentLoaded", () => {
    const fetchButton = document.getElementById("fetchButton");
    const resultsBody = document.getElementById("resultsBody");
    const errorContainer = document.getElementById("errorContainer");

    fetchButton.addEventListener("click", fetchStationData);

    async function fetchStationData() {
        resultsBody.innerHTML = "";
        errorContainer.textContent = "";
        const apiUrl =
            "https://corsproxy.io/?https://www.ncei.noaa.gov/cdo-web/api/v2/datasets?limit=5&offset=6";
        try {
            const response = await fetch(apiUrl, {
                headers: {
                    token: "taxnbKqIsmyWtyLkXJOCZWJCJYdEKHvt",
                },
            });

            if (!response.ok) {
                let errorMsg = `Błąd pobierania danych (Status: ${response.status})`;
                if (response.status === 401 || response.status === 403) {
                    errorMsg += " - Sprawdź, czy token API jest poprawny.";
                }
                throw new Error(errorMsg);
            }
            const data = await response.json();
            if (!data.results || data.results.length === 0) {
                errorContainer.textContent =
                    "Nie znaleziono żadnych lokalizacji dla tego zapytania.";
                return;
            }

            data.results.forEach((dataset) => {
                const row = document.createElement("tr");
                const id = dataset.id || "Brak danych";
                const name = dataset.name || "Brak danych";
                const mindate = dataset.mindate || "Brak danych";
                const datacoverage = dataset.datacoverage || "Brak danych";

                row.innerHTML = `
                    <td>${id}</td>
                    <td>${name}</td>
                    <td>${mindate}</td>
                    <td>${datacoverage}</td>
                `;
                resultsBody.appendChild(row);
            });
        } catch (error) {
            errorContainer.textContent = error.message;
            console.error("Wystąpił błąd:", error);
        }
    }
});
