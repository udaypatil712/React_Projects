import style from "./Weather.module.css";
import { CiSearch } from "react-icons/ci";

import { useRef, useState } from "react";
import { FetchCity } from "./FetchCity";

export function Weather() {
  const cityInp = useRef();
  const [weather, setWeather] = useState(null);

  const getWeather = () => {
    const cityName = cityInp.current.value.trim();
    if (!cityName) return; // prevent empty input

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=2fecef1bb4f3689f035445ff64b11bac`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setWeather(data);
      })
      .catch((err) => console.error("Error fetching weather:", err));

    cityInp.current.value = "";
  };

  return (
    <div className={style.container}>
      <div className={style.searchCity}>
        <div className={style.inputBox}>
          <CiSearch id={style.icon} />
          <input placeholder="Search the Place.." type="text" ref={cityInp} />
        </div>
        <button onClick={getWeather}>Search</button>
      </div>

      {/* ✅ Conditional Rendering */}
      {weather && weather.main ? (
        <FetchCity weather={weather}></FetchCity>) : (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          Enter a city to view weather 🌤️
        </p>
      )}
    </div>
  );
}
