import { DayWeatherData } from "./DayWeatherData";
import { WeatherCardData } from "./WeatherCardData";

export interface WeatherApiResponse {
  currentConditions: WeatherCardData;
  // hourly: HourWeatherData[],
  days: DayWeatherData[];
}
