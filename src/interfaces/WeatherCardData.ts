export interface WeatherCardData {
  cloudcover: number
  conditions?: string
  dew: number
  feelslike: number //температуура
  humidity: number
  snow: number
  visibility: number
  windspeed: number
  pressure: number
  date: string //И для дня и для времени
  hours: WeatherCardData[];
}
