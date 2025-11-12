import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const NOAA_TOKEN = process.env.NOAA_TOKEN;

// Middleware
app.use(cors());
app.use(express.json());
// Serwuj pliki statyczne z tego samego folderu
app.use(express.static("."));

// Sprawdzenie tokena
if (!NOAA_TOKEN) {
    console.error("BŁĄD: Brak tokena NOAA_TOKEN w pliku .env");
    process.exit(1);
}

// Endpoint proxy dla stacji NOAA
app.get("/api/stations", async (req, res) => {
    try {
        const { limit = 1000, offset = 1 } = req.query;

        console.log(`Pobieranie stacji: limit=${limit}, offset=${offset}`);

        const response = await fetch(
            `https://www.ncei.noaa.gov/cdo-web/api/v2/stations?limit=${limit}&offset=${offset}`,
            {
                headers: {
                    token: NOAA_TOKEN,
                },
            },
        );

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`Błąd API NOAA (${response.status}):`, errorText);
            return res.status(response.status).json({
                error: `Błąd API NOAA: ${response.status}`,
                details: errorText,
            });
        }

        const data = await response.json();
        console.log(`Pobrano ${data.results?.length || 0} stacji`);

        res.json(data);
    } catch (error) {
        console.error("Błąd serwera:", error);
        res.status(500).json({
            error: "Błąd serwera proxy",
            message: error.message,
        });
    }
});

// Test endpoint
app.get("/api/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Serwer proxy działa",
        hasToken: !!NOAA_TOKEN,
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Serwer proxy działa na http://localhost:${PORT}`);
    console.log(`📡 Token NOAA: ${NOAA_TOKEN ? "✓ Skonfigurowany" : "✗ Brak"}`);
});
