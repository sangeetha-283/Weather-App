import { useState } from "react";
import axios from "axios";
import bg from "../assets/Weather.jpg";
import "./style.css";


const Weather = () => {
    const [city, setcity] = useState("");
    const [weather, setweather] = useState("");
    const [temp, settemp] = useState("");
    const [desc, setdesc] = useState("");
    const [humidity, sethumidity] = useState("");
    const [speed, setspeed] = useState("");


    function handleCity(evt) {
        setcity(evt.target.value)
    }
    function getWeather() {
        var weatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7545e2755266723301a6b9b41d24b5aa`)
        weatherData.then(function (success) {
            console.log(success.data)
            setweather(success.data.weather[0].main)
            settemp(success.data.main.temp)
            setdesc(success.data.weather[0].description)
            sethumidity(success.data.main.humidity)
            setspeed(success.data.wind.speed)
        })
    }
    return (
        <div className="weather"
            style={{
                backgroundImage: `url(${bg})`,
                minHeight: "100vh",
                width: "100%",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>
            <h1>Live Weather Report</h1>
            <div className="search-box">
            <input className="search-input" onChange={handleCity} value={city} type="text" placeholder="Enter City" />
            <button className="search-btn" onClick={getWeather}>Search</button>
            </div>
            <div className="weather-grid">
                <div className="weather-card">
                    <svg width="100" height="100" viewBox="0 0 48 48" fill="none">
                        <path d="M34 20C34 15.58 30.42 12 26 12C22.71 12 19.82 13.92 18.5 16.79C17.93 16.29 17.24 16 16.5 16C14.57 16 13 17.57 13 19.5C13 20.22 13.21 20.89 13.58 21.46C10.98 22.2 9 24.71 9 27.5C9 30.81 11.69 33.5 15 33.5H32C35.31 33.5 38 30.81 38 27.5C38 24.47 36 21.92 33.2 21.23C33.72 20.58 34 19.81 34 19Z" fill="#fff" />
                    </svg>

                    <h3>Weather</h3>
                    <p>{weather}</p>
                </div>
                <div className="weather-card">
                    <svg width="100" height="100" viewBox="0 0 48 48" fill="none">
                        <path d="M24 6C21.24 6 19 8.24 19 11V28.17C17.22 29.42 16 31.55 16 34C16 38.42 19.58 42 24 42C28.42 42 32 38.42 32 34C32 31.55 30.78 29.42 29 28.17V11C29 8.24 26.76 6 24 6Z" stroke="#fff" stroke-width="3" />
                    </svg>
                    <h3>Temperature</h3>
                    <p>{temp}°C</p>
                </div>
                <div className="weather-card">
                    <svg width="100" height="100" viewBox="0 0 48 48" fill="none">
                        <path d="M16 30H32" stroke="#fff" stroke-width="3" stroke-linecap="round" />
                        <path d="M12 36H36" stroke="#fff" stroke-width="3" stroke-linecap="round" />
                        <path d="M34 20C34 15.58 30.42 12 26 12C22.71 12 19.82 13.92 18.5 16.79C17.93 16.29 17.24 16 16.5 16C14.57 16 13 17.57 13 19.5C13 20.22 13.21 20.89 13.58 21.46" stroke="#fff" stroke-width="3" stroke-linecap="round" />
                    </svg>

                    <h3>Feels Like</h3>
                    <p>{desc}</p>
                </div>
                <div className="weather-card">
                    <svg width="100" height="100" viewBox="0 0 48 48" fill="none">
                        <path d="M24 6C24 6 14 17.24 14 26C14 32.63 18.92 38 24 38C29.08 38 34 32.63 34 26C34 17.24 24 6 24 6Z" stroke="#fff" stroke-width="3" />
                    </svg>

                    <h3>Humidity</h3>
                    <p>{humidity}%</p>
                </div>

                <div className="weather-card">
                    <svg width="100" height="100" viewBox="0 0 48 48" fill="none">
                        <path d="M10 18H30C33 18 35 16 35 13.5C35 11 33 9 30.5 9" stroke="#fff" stroke-width="3" stroke-linecap="round" />
                        <path d="M15 30H35C38 30 40 32 40 34.5C40 37 38 39 35.5 39" stroke="#fff" stroke-width="3" stroke-linecap="round" />
                        <path d="M8 24H28" stroke="#fff" stroke-width="3" stroke-linecap="round" />
                    </svg>

                    <h3>Wind Speed</h3>
                    <p>{speed} m/s</p>
                </div>
            </div>
        </div>
    )
}

export default Weather;