import { FC, useEffect, useState } from "react";

import "./App.css";
import {
  CurrentForecast,
  DayForecast,
  HourForecast,
} from "./components/components";
import { WeatherApiResponse } from "./interfaces/WeatherApiResponse";
import { getWeather } from "./api/getWeather";
import SearchCity from "./components/Search/Search";

const App: FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherApiResponse | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getWeather(city);
      setWeatherData(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="left">
        <SearchCity onSearch={handleSearch} />
        {weatherData && (
          <CurrentForecast data={weatherData.currentConditions} />
        )}
      </div>

      <div className="right">
        {weatherData && <DayForecast days={weatherData.days} />}
      </div>
    </>
  );
};

export default App;
