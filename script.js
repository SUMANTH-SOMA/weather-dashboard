const apiKey = "a155253c535e4482b7ba5692a77e7d4d";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weather-icon");

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    temperature.textContent = "Loading...";
    cityName.textContent = "Fetching...";

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (data.cod != 200) {
            cityName.textContent = "City Not Found";
            temperature.textContent = "--°C";
            description.textContent = "Try another city";
            humidity.textContent = "--%";
            wind.textContent = "-- km/h";
            weatherIcon.textContent = "❌";
            return;
        }

        cityName.textContent = data.name;
        temperature.textContent = `${Math.round(data.main.temp)}°C`;

        description.textContent =
            data.weather[0].description
                .replace(/\b\w/g, c => c.toUpperCase());

        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${data.wind.speed} km/h`;

        const weatherIcons = {
            Clear: "☀️",
            Clouds: "☁️",
            Rain: "🌧️",
            Drizzle: "🌦️",
            Thunderstorm: "⛈️",
            Snow: "❄️",
            Mist: "🌫️",
            Fog: "🌫️",
            Haze: "🌫️",
            Smoke: "🌫️",
            Dust: "🌪️",
            Sand: "🌪️"
        };

        weatherIcon.textContent =
            weatherIcons[data.weather[0].main] || "🌍";

    } catch (error) {
        alert("Something went wrong");
        console.log(error);
    }
}

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});