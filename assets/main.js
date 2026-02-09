const API_KEY = "325f6dbf419148b7a2e193123260902";
const BASE_URL = "https://api.weatherapi.com/v1/current.json";

const locationSelect = document.getElementById("locationSelect");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

const cityNameEl = document.getElementById("cityName");
const weatherIconEl = document.getElementById("weatherIcon");
const weatherTextEl = document.getElementById("weatherText");
const tempEl = document.getElementById("temp");

function showStatus(message) {
  statusEl.textContent = message;
}

function showResult() {
  resultEl.classList.remove("hidden");
}

function hideResult() {
  resultEl.classList.add("hidden");
}

async function fetchWeather(city) {
  const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  return res.json();
}

function renderWeather(data) {
  const name = data.location.name;
  const region = data.location.region;
  const country = data.location.country;

  const tempC = data.current.temp_c;
  const conditionText = data.current.condition.text;
  const iconPath = data.current.condition.icon;

  cityNameEl.textContent = `${name}${region ? ", " + region : ""} (${country})`;
  weatherTextEl.textContent = conditionText;
  tempEl.textContent = `Temperature: ${tempC}°C`;

  document.getElementById("updated").textContent =
  `Last updated: ${data.current.last_updated}`;

  weatherIconEl.src = iconPath.startsWith("//") ? `https:${iconPath}` : iconPath;
  weatherIconEl.alt = conditionText;

  showResult();
}

locationSelect.addEventListener("change", async () => {
  const city = locationSelect.value;
  if (!city) return;

  locationSelect.disabled = true;
hideResult();
showStatus("Loading...");


  try {
    const data = await fetchWeather(city);
    renderWeather(data);
showStatus("");
locationSelect.disabled = false;

  } catch (err) {
    showStatus(`Could not load weather for "${city}". (${err.message})`);
    hideResult();
    locationSelect.disabled = false;

  }
});

// Nice default message
showStatus("Select a city to see the weather.");


