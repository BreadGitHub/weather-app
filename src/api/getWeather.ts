import axios, { AxiosPromise } from "axios";
import { WeatherApiResponse } from "../interfaces/WeatherApiResponse";

//         const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_ID}`

const api = axios.create({
  baseURL:
    "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services",
});

export const getWeather = async (city: string) => {
    try {
        const data = await api.get(
          `/timeline/${city}?unitGroup=us&include=hours%2Cdays%2Ccurrent&key=${
            import.meta.env.VITE_APP_ID
          }&contentType=json`
        );

        return data.data;

    } catch(e) {
        console.error(e)
    }

};
