import { useState, useCallback } from 'react';
import { fetchWeather } from '../utils/fetchWeather';
import type { WeatherData } from '../utils/fetchWeather';
import {
  fetchLocationByCity,
  fetchLocationByCoordinates,
} from '../utils/fetchLocation';
import { getConditionDetails } from '../utils/weatherMap';

export interface UseWeatherState {
  weather: WeatherData | null;
  location: string;
  loading: boolean;
  error: string | null;
  condition: ReturnType<typeof getConditionDetails> | null;
}

export interface UseWeatherReturn extends UseWeatherState {
  fetchWeatherByCoords: (lat: number, lon: number) => Promise<void>;
  fetchWeatherByCity: (cityName: string) => Promise<void>;
  refresh: () => Promise<void>;
}

/**
 * Custom hook for managing weather data
 */
export const useWeather = (): UseWeatherReturn => {
  const [state, setState] = useState<UseWeatherState>({
    weather: null,
    location: '',
    loading: false,
    error: null,
    condition: null,
  });

  const [lastCoords, setLastCoords] = useState<{
    lat: number;
    lon: number;
  } | null>(null);

  // Fetch weather by coordinates
  const fetchWeatherByCoords = useCallback(
    async (lat: number, lon: number) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        // Fetch weather and location in parallel
        const [weatherData, locationName] = await Promise.all([
          fetchWeather(lat, lon),
          fetchLocationByCoordinates(lat, lon),
        ]);

        const condition = getConditionDetails(weatherData.weatherCode);

        setState({
          weather: weatherData,
          location: locationName,
          loading: false,
          error: null,
          condition,
        });

        setLastCoords({ lat, lon });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'Failed to fetch weather';
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    },
    []
  );

  // Fetch weather by city name
  const fetchWeatherByCity = useCallback(async (cityName: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const locationData = await fetchLocationByCity(cityName);
      const weatherData = await fetchWeather(
        locationData.latitude,
        locationData.longitude
      );

      const condition = getConditionDetails(weatherData.weatherCode);
      const locationString = locationData.admin1
        ? `${locationData.name}, ${locationData.admin1}`
        : locationData.name;

      setState({
        weather: weatherData,
        location: locationString,
        loading: false,
        error: null,
        condition,
      });

      setLastCoords({
        lat: locationData.latitude,
        lon: locationData.longitude,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to fetch weather';
      setState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
    }
  }, []);

  // Refresh current weather
  const refresh = useCallback(async () => {
    if (lastCoords) {
      await fetchWeatherByCoords(lastCoords.lat, lastCoords.lon);
    }
  }, [lastCoords, fetchWeatherByCoords]);

  return {
    ...state,
    fetchWeatherByCoords,
    fetchWeatherByCity,
    refresh,
  };
};
