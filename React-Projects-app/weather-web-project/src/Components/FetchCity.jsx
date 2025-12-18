import style from "./Weather.module.css";
import { LuSun } from "react-icons/lu";
import { FaCloudRain } from "react-icons/fa";

export function FetchCity({ weather }) {
  const week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return (
    <>
      <main>
        <div className={style.left}>
          <div className={style.displayTemp}>
            <div className={style.cityName}>
              <span>{weather.name}</span>
              <p>{new Date().toDateString()}</p>
            </div>

            <div className={style.temprature}>
              <span>
                <LuSun />
              </span>
              <h1>{Math.round(weather.main.temp)}°C</h1>
            </div>
          </div>

          <div className={style.gridContainer}>
            <div className={style.item}>
              <span id={style.tempName}>Feels Like</span>
              <span id={style.temp}>{weather.main.feels_like}°C</span>
            </div>
            <div className={style.item}>
              <span id={style.tempName}>Humidity</span>
              <span id={style.temp}>{weather.main.humidity}%</span>
            </div>
            <div className={style.item}>
              <span id={style.tempName}>Wind</span>
              <span id={style.temp}>{weather.wind.speed} km/h</span>
            </div>
            <div className={style.item}>
              <span id={style.tempName}>Pressure</span>
              <span id={style.temp}>{weather.main.pressure} hPa</span>
            </div>
          </div>

          <div className={style.daily}>
            <span>Daily Forecast</span>
            <div className={style.Days}>
              {week.map((val, ind) => (
                <div id={style.day} key={ind}>
                  <span>{val}</span>
                  <span>
                    <FaCloudRain />
                  </span>
                  <div className={style.dayTemp}>
                    <span>20°</span>
                    <span>14°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={style.right}></div>
      </main>
    </>
  );
}
