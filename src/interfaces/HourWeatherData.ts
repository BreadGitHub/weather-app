import { WeatherCardData } from "./WeatherCardData";

export interface HourWeatherData extends WeatherCardData {
  time?: string;
}
