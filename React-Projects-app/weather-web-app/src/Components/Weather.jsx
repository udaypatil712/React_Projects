import { useRef, useState } from "react";
import style from "./Weather.module.css";
import { IoSearch } from "react-icons/io5";

function Weather() {
  const cityRef = useRef();
  const [weather, setWeather] = useState(null);

  const getWeather = () => {
    const cityName = cityRef.current.value;

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=2fecef1bb4f3689f035445ff64b11bac`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setWeather(data);
      });
    cityRef.current.value = "";
  };

  return (
    <div className={style.container}>
      <div className={style.header}>
        <input type="text" placeholder="Enter city" ref={cityRef} />
        <span onClick={getWeather}>
          <IoSearch />
        </span>
      </div>

      {weather && (
        <>
          <div className={style.main}>
            <h2>{weather.name}</h2>
            <span>{weather.main.temp}°C</span>
            <span>{weather.weather[0].main}</span>
          </div>

          <div className={style.climate}>
            <span>{weather.wind.speed} km/hr</span>
            <span>Wind</span>
            <span>{weather.main.humidity}%</span>
            <span>Humidity</span>
          </div>
        </>
      )}
    </div>  
  );
}

export default Weather;
