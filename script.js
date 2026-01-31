const lat = 41.0082;
    const lon = 28.9784;

    function weatherIcon(code) {
        if (code === 0) return "☀️";
        if ([1,2].includes(code)) return "🌤️";
        if (code === 3) return "☁️";
        if ([45,48].includes(code)) return "🌫️";
        if ([51,53,55,61,63,65].includes(code)) return "🌧️";
        if ([71,73,75].includes(code)) return "❄️";
        if ([95,96,99].includes(code)) return "⛈️";
        return "🌡️";
    }

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max&timezone=Europe/Istanbul`)
        .then(res => res.json())
        .then(data => {
            // BUGÜN
            const todayCode = data.current_weather.weathercode;
            document.getElementById("todayIcon").innerText = weatherIcon(todayCode);
            document.getElementById("todayTemp").innerText =
                data.current_weather.temperature + "°C";
            document.getElementById("todayText").innerText = "Anlık Hava Durumu";

            // 3 GÜN
            const forecastDiv = document.getElementById("forecast");
            for (let i = 1; i <= 3; i++) {
                forecastDiv.innerHTML += `
                    <div class="day">
                        <span>${new Date(data.daily.time[i]).toLocaleDateString("tr-TR",{weekday:"long"})}</span>
                        <span>${weatherIcon(data.daily.weathercode[i])}</span>
                        <span>${data.daily.temperature_2m_max[i]}°C</span>
                    </div>
                `;
            }
        })
        .catch(() => {
            document.body.innerText = "Veri alınamadı";
        });