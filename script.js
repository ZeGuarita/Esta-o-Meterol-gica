// Elementos da interface
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');

const weatherDisplay = document.getElementById('weather-display');
const loader = document.getElementById('loader');
const errorMsg = document.getElementById('error-msg');

const cityName = document.getElementById('city-name');
const weatherCondition = document.getElementById('weather-condition');
const tempValue = document.getElementById('temp-value');
const humidityVal = document.getElementById('humidity-val');
const windVal = document.getElementById('wind-val');

// Dicionário para traduzir os códigos WMO da Open-Meteo
const openMeteoConditions = {
  0: 'Céu limpo',
  1: 'Ensolarado / Poucas nuvens',
  2: 'Parcialmente nublado',
  3: 'Encoberto',
  45: 'Névoa',
  48: 'Névoa com geada',
  51: 'Garoa leve',
  53: 'Garoa moderada',
  55: 'Garoa densa',
  61: 'Chuva leve',
  63: 'Chuva moderada',
  65: 'Chuva forte',
  71: 'Neve leve',
  73: 'Neve moderada',
  75: 'Neve forte',
  80: 'Pancadas de chuva leves',
  81: 'Pancadas de chuva moderadas',
  82: 'Pancadas de chuva violentas',
  95: 'Trovoada fraca ou moderada',
  96: 'Trovoada com granizo leve',
  99: 'Trovoada com granizo forte'
};

// Eventos de escuta (clique e tecla Enter)
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    handleSearch();
  }
});

function handleSearch() {
  const city = cityInput.value.trim();
  if (city) {
    fetchWeatherFromOpenMeteo(city);
  }
}

async function fetchWeatherFromOpenMeteo(city) {
  showState('loading');

  try {
    // Passo 1: API de Geocoding da Open-Meteo para converter o nome da cidade em Latitude/Longitude
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      showState('error');
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Passo 2: API de Previsão da Open-Meteo usando as coordenadas encontradas
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();

    // Extrair os dados atuais
    const { temperature_2m, relative_humidity_2m, weather_code, wind_speed_10m } = weatherData.current;

    // Atualizar a tela
    cityName.textContent = `${name}, ${country}`;
    tempValue.textContent = Math.round(temperature_2m);
    humidityVal.textContent = `${relative_humidity_2m}%`;
    windVal.textContent = `${Math.round(wind_speed_10m)} km/h`;
    weatherCondition.textContent = openMeteoConditions[weather_code] || 'Condição desconhecida';

    showState('success');
  } catch (error) {
    console.error('Erro na requisição Open-Meteo:', error);
    showState('error');
  }
}

// Função utilitária para alternar estados da tela
function showState(state) {
  loader.classList.add('hidden');
  weatherDisplay.classList.add('hidden');
  errorMsg.classList.add('hidden');

  if (state === 'loading') {
    loader.classList.remove('hidden');
  } else if (state === 'success') {
    weatherDisplay.classList.remove('hidden');
  } else if (state === 'error') {
    errorMsg.classList.remove('hidden');
  }
}