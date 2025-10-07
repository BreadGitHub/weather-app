import React, { FC, use, useEffect } from "react";
import styles from "./WeatherCard.module.css";
import { WeatherCardData } from "../../interfaces/WeatherCardData";
import { clear, overcast, partially_cloudy, partially_cloudy_wind, partially_cloudy_rain_snow } from "../../assets/icons";

interface WeatherCardProps {
  day: WeatherCardData;
  onClick?: () => void;
}

interface WeatherImages {
  [key: string]: string;
}

const weatherImages: WeatherImages = {
  "clear": clear,
  "partially cloudy": partially_cloudy,
  "rainy": partially_cloudy_wind,
  "cloudy": "",
  "default": "",
  "rain, overcast": "",
  "overcast": overcast,
  "rain, partially cloudy": "",
  "snow, rain, overcast" : partially_cloudy_rain_snow,
};

const WeatherCard: FC<WeatherCardProps> = ({ day, onClick }) => {
  const conditions = day.conditions
    ? day.conditions.toLocaleLowerCase().trim()
    : "default";

  const image = weatherImages[conditions];

  return (
    <button className={styles["weather-card"]} onClick={onClick}>
      <span>{day.feelslike}°C</span> {/*Температура*/}
      <img src={image} alt="img" className={styles["ico"]} />
      <span>{day.conditions}</span> {/*Описание*/}
    </button>
  );
};

export default WeatherCard;
