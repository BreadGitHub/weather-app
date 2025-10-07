import React, { FC, useEffect, useState } from "react";
import styles from "./HourForecast.module.css"
import { WeatherCardData } from "../../interfaces/WeatherCardData";
import WeatherCard from "../WeatherCard/WeatherCard";

interface HourForecastProps {
    hours: WeatherCardData[]
}

const DayForecast: FC<HourForecastProps> = ({hours}) => {
    
    
    return (


        <div className={styles["hour-forecast"]}>
            <div className={styles["top"]}>
                {/* <img src="" alt="" /> */}
                <p> HOURLY FORECAST</p>
            </div>

            <div className={styles["bottom"]}>
                <div className={styles["block-list"]}>
                    {hours && hours.map((hour,index) =>(
                        hour? (
                            <WeatherCard key={index} day={hour}/>
                        ):null
                    ))}
                </div>
            </div>
        </div>
    )
}

export default DayForecast;