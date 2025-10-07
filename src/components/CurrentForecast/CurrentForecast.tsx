import React, { FC, useEffect, useRef, useState } from "react";
import styles from "./CurrentForecast.module.css"
import { WeatherCardData } from "../../interfaces/WeatherCardData";

interface CurrentWeatherProps {
    data: WeatherCardData
}

const CurrentForecast: FC<CurrentWeatherProps> = ({data}) => {

    console.log("Вот что приходит в компонент", data)
    
    return (
        <div className={styles["current-forecast"]}>
            <div className={styles["top"]}>
                <span>{data.feelslike}°C</span> 
                <p>{data.conditions}</p>
            </div>

            <div className={styles["bottom"]}>
                <div className={styles["block-list"]}>

                    <div className={styles["block-item"]}>
                        <span><img src="" alt="" className={styles["weather-ico"]}/> Cloudcover</span>
                        <p>{data.cloudcover}</p>
                    </div>

                    <div className={styles["block-item"]}>
                        <span><img src="" alt="" className={styles["weather-ico"]}/> Dew</span>
                        <p>{data.dew}</p>
                    </div>
                    <div className={styles["block-item"]}>
                        <span><img src="" alt="" className={styles["weather-ico"]}/> Humidity</span>
                        <p>{data.humidity}</p>
                    </div>
                    
                    <div className={styles["block-item"]}>
                        <span><img src="" alt="" className={styles["weather-ico"]}/> Snow</span>
                        <p>{data.snow}</p>
                    </div>
                    
                    <div className={styles["block-item"]}>
                        <span><img src="" alt="" className={styles["weather-ico"]}/> Visibility</span>
                        <p>{data.visibility}</p>
                    </div>
                    

                </div>
            </div>
        </div>
    )
}

export default CurrentForecast;