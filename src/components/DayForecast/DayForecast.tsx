import React, { FC, useEffect, useState } from "react";
import styles from "./DayForecast.module.css";
import { WeatherCardData } from "../../interfaces/WeatherCardData";
import WeatherCard from "../WeatherCard/WeatherCard";
import { HourForecast } from "../components";

interface DayForeacstProps {
  days: WeatherCardData[];
}

const DayForecast: FC<DayForeacstProps> = ({ days }) => {
  console.log("Это из компонента DayForecast:", days);

  const [selectedDay, setSelectedDay] = useState<WeatherCardData | null>(null);

  const handleDayClick = (day: WeatherCardData) => {
    setSelectedDay(day);
  };

  return (
    <div className="forecast">
      <div className={styles["day-forecast"]}>
        <div className={styles["top"]}>
          <p> DAILY FORECAST</p>
        </div>

        <div className={styles["bottom"]}>
          <div className={styles["block-list"]}>
            {days && 
              days.map((day, index) => (
                <WeatherCard
                  key={index}
                  day={day}
                  onClick={() => handleDayClick(day)}
                />
              ))}
          </div>
        </div>
      </div>

      <div>
        {selectedDay && selectedDay.hours && (
          <HourForecast hours={selectedDay.hours} />
        )}
      </div>
    </div>
  );
};

export default DayForecast;
