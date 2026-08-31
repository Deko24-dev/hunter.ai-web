// API Configuration
const API_KEY = 'b6fd43b51e910c9b487dd4caa3be9f11'; // OpenWeatherMap API Key (Free tier)
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const mainWeather = document.getElementById('mainWeather');
const weatherDetails = document.getElementById('weatherDetails');
const forecast = document.getElementById('forecast');
const favorites = document.getElementById('favorites');

// Default city
let currentCity = 'Madrid';
let favoriteCities = JSON.parse(localStorage.getItem('favoriteCities')) || ['Madrid', 'Barcelona', 'Valencia'];

// Event Listeners
searchBtn.addEventListener('click', searchWeather);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWeather();
});

// Initialize
window.addEventListener('load', () => {
    fetchWeather(currentCity);
    displayFavorites();
});

// Fetch Weather Data
async function fetchWeather(city) {
    try {
        showLoading();
        hideError();

        // Get current weather
        const weatherResponse = await fetch(
            `${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
        );

        if (!weatherResponse.ok) {
            throw new Error('Ciudad no encontrada');
        }

        const weatherData = await weatherResponse.json();
        currentCity = weatherData.name;
        displayCurrentWeather(weatherData);

        // Get 5-day forecast
        const forecastResponse = await fetch(
            `${API_BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=es`
        );

        const forecastData = await forecastResponse.json();
        displayForecast(forecastData);

        // Add to favorites if not already there
        if (!favoriteCities.includes(currentCity)) {
            favoriteCities.push(currentCity);
            localStorage.setItem('favoriteCities', JSON.stringify(favoriteCities));
        }

        hideLoading();
        searchInput.value = '';
    } catch (error) {
        showError(error.message);
        hideLoading();
    }
}

// Display Current Weather
function displayCurrentWeather(data) {
    const { main, weather, wind, clouds, sys, visibility, dt } = data;
    const description = weather[0].description;
    const icon = getWeatherIcon(weather[0].main);
    const lastUpdate = new Date(dt * 1000).toLocaleString('es-ES');

    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('weatherDesc').textContent = description.charAt(0).toUpperCase() + description.slice(1);
    document.getElementById('lastUpdate').textContent = `Actualizado: ${lastUpdate}`;
    document.getElementById('temp').textContent = Math.round(main.temp);
    document.getElementById('weatherIcon').textContent = icon;
    document.getElementById('humidity').textContent = `${main.humidity} %`;
    document.getElementById('windSpeed').textContent = `${(wind.speed * 3.6).toFixed(1)} km/h`;
    document.getElementById('feelsLike').textContent = `${Math.round(main.feels_like)} °C`;
    document.getElementById('pressure').textContent = `${main.pressure} mb`;
    document.getElementById('visibility').textContent = `${(visibility / 1000).toFixed(1)} km`;
    document.getElementById('cloudiness').textContent = `${clouds.all} %`;
}

// Display Forecast
function displayForecast(data) {
    const forecastGrid = document.getElementById('forecastGrid');
    forecastGrid.innerHTML = '';

    // Get 5-day forecast (one per day at noon)
    const dailyForecasts = {};

    data.list.forEach(forecast => {
        const date = new Date(forecast.dt * 1000);
        const day = date.toLocaleDateString('es-ES', { weekday: 'short', month: 'short', day: 'numeric' });

        if (!dailyForecasts[day] && Object.keys(dailyForecasts).length < 5) {
            dailyForecasts[day] = {
                date: day,
                temp: Math.round(forecast.main.temp),
                description: forecast.weather[0].main,
                icon: getWeatherIcon(forecast.weather[0].main)
            };
        }
    });

    Object.values(dailyForecasts).forEach(item => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-date">${item.date}</div>
            <div class="forecast-icon">${item.icon}</div>
            <div class="forecast-temp">${item.temp}°C</div>
            <div class="forecast-desc">${item.description}</div>
        `;
        forecastGrid.appendChild(card);
    });
}

// Display Favorites
function displayFavorites() {
    const favoritesGrid = document.getElementById('favoritesGrid');
    favoritesGrid.innerHTML = '';

    favoriteCities.forEach(city => {
        const card = document.createElement('div');
        card.className = 'favorite-card';
        card.innerHTML = `
            <div class="favorite-info">
                <div class="favorite-city">${city}</div>
                <div class="favorite-temp" id="fav-${city}">Cargando...</div>
            </div>
            <button class="favorite-remove" onclick="removeFavorite('${city}')">✕</button>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('favorite-remove')) return;
            fetchWeather(city);
        });

        favoritesGrid.appendChild(card);

        // Get quick info for favorite
        fetch(`${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`)
            .then(res => res.json())
            .then(data => {
                document.getElementById(`fav-${city}`).textContent = `${Math.round(data.main.temp)}°C - ${data.weather[0].main}`;
            })
            .catch(() => {
                document.getElementById(`fav-${city}`).textContent = 'Error';
            });
    });
}

// Remove Favorite
function removeFavorite(city) {
    favoriteCities = favoriteCities.filter(c => c !== city);
    localStorage.setItem('favoriteCities', JSON.stringify(favoriteCities));
    displayFavorites();
}

// Search Weather
function searchWeather() {
    const city = searchInput.value.trim();
    if (city) {
        fetchWeather(city);
    }
}

// Get Weather Icon
function getWeatherIcon(weatherMain) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Thunderstorm': '⛈️',
        'Drizzle': '🌦️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Smoke': '💨',
        'Haze': '🌫️',
        'Dust': '🌪️',
        'Fog': '🌫️',
        'Sand': '🌪️',
        'Ash': '🌋',
        'Squall': '💨',
        'Tornado': '🌪️'
    };
    return icons[weatherMain] || '🌤️';
}

// UI Helpers
function showLoading() {
    loading.classList.remove('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showError(message) {
    errorDiv.textContent = `❌ Error: ${message}`;
    errorDiv.classList.add('show');
}

function hideError() {
    errorDiv.classList.remove('show');
}