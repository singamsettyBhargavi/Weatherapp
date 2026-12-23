const citydet = document.getElementById("citydet");
const btn = document.getElementById("btn");
const weatherdet = document.getElementById("weatherdet");
const refreshbtn = document.getElementById("refreshbtn");

btn.addEventListener("click",()=>{
    weatherdet.textContent = "";
    document.body.style.backgroundImage = "";
    const city = citydet.value.trim();
    if(city == ""){
        weatherdet.textContent = "Please enter a city name!";
    }else{
        // weatherdet.textContent = `Searching weather for ${city}...`;
        getweather(city);
    }
});

async function getweather(city){
    try{
        weatherdet.textContent = "Fetching weather details...";
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);

        if(!response.ok){
            throw new Error("Failed to city data")
        }
        const data = await response.json();
        if(!data.results || data.results.length === 0){
            throw new Error("city not found")
        }    
        const citydata = data.results[0]
        // weatherdet.textContent = `${citydata.name}, ${citydata.latitude}, ${citydata.longitude}`;
        
        const latitude = citydata.latitude;
        const longitude = citydata.longitude;

        const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`);

        if(!weatherResponse.ok){
            throw new Error("Failed to fetch weather");
        }
        const weatherdata = await weatherResponse.json();

        const weathercode = weatherdata.current.weather_code;
            let weatherDescription;

           if (weathercode === 0) {
                weatherDescription = "☀️ Clear sky";
                document.body.className = "sunny";
            } else if (weathercode === 1 || weathercode === 2 || weathercode === 3) {
                weatherDescription = "🌤️ Partly cloudy";
                document.body.className = "partly-cloudy";
            } else if (weathercode === 45 || weathercode === 48) {
                weatherDescription = "🌫️ Foggy";
                document.body.className = "cloudy";
            } else if (weathercode >= 51 && weathercode <= 67) {
                weatherDescription = "🌧️ Rainy";
                document.body.className = "rainy";
            } else if (weathercode >= 71 && weathercode <= 77) {
                weatherDescription = "❄️ Snowy";
                document.body.className = "cloudy";
            } else if (weathercode >= 95 && weathercode <= 99) {
                weatherDescription = "⛈️ Thunderstorm";
                document.body.className = "thunderstorm";
            } else {
                weatherDescription = "Weather condition unavailable";
            }
       
        weatherdet.textContent = `
                City: ${citydata.name}
                Temperature: ${weatherdata.current.temperature_2m}°C
                Humidity: ${weatherdata.current.relative_humidity_2m}%
                Feels like: ${weatherdata.current.apparent_temperature}°C
                Wind speed: ${weatherdata.current.wind_speed_10m} km/h 
                Weather: ${weatherDescription}
                `;
        // console.log(citydata.name);
        // console.log(weatherdata.current.temperature_2m);
        // console.log(weatherdata.current.relative_humidity_2m);
        // console.log(weatherdata.current.apparent_temperature);
        // console.log(weatherdata.current.wind_speed_10m);

    }catch(error){
        weatherdet.textContent = error.message;
console.error(error);
    }
}
refreshbtn.addEventListener("click",()=>{
    citydet.value="";
    weatherdet.innerHTML= `<div id="welcome">
            <h2>🌤️ Check Weather Instantly</h2>
            <p>Enter a city name above to see the current details.</p>
        </div>`;
        document.body.className="";
        document.body.style.backgroundImage="";

});
