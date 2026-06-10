<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Estação Meteorológica</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: linear-gradient(to bottom, #87ceeb, #f0f8ff);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }

        .weather-container {
            background-color: rgba(255, 255, 255, 0.9);
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        }

        h1 {
            margin-bottom: 20px;
        }

        .weather-info {
            font-size: 1.2em;
            margin: 10px 0;
        }

        input {
            padding: 10px;
            width: 80%;
            border-radius: 5px;
            border: 1px solid #ccc;
            margin-bottom: 10px;
        }

        button {
            padding: 10px 20px;
            border-radius: 5px;
            border: none;
            background-color: #007BFF;
            color: white;
            cursor: pointer;
        }

        button:hover {
            background-color: #0056b3;
        }

    </style>
</head>
<body>
    <div class="weather-container">
        <h1>Estação Meteorológica</h1>
        <input type="text" id="city" placeholder="Digite a cidade">
        <button onclick="getWeather()">Verificar Clima</button>
        <div class="weather-info" id="temperature"></div>
        <div class="weather-info" id="humidity"></div>
        <div class="weather-info" id="condition"></div>
    </div>

    <script>
        async function getWeather() {
            const city = document.getElementById('city').value;
            if (!city) {
                alert('Por favor, digite uma cidade.');
                return;
            }

            const apiKey = 'SUA_CHAVE_API_AQUI'; // Cadastre-se em https://openweathermap.org/ para obter
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error('Cidade não encontrada');
                const data = await response.json();

                document.getElementById('temperature').innerText = `Temperatura: ${data.main.temp}°C`;
                document.getElementById('humidity').innerText = `Umidade: ${data.main.humidity}%`;
                document.getElementById('condition').innerText = `Condição: ${data.weather[0].description}`;
            } catch (error) {
                alert(error.message);
            }
        }
    </script>
</body>
</html>
