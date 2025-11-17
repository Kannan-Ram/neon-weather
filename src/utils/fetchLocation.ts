// Fetch location data using Open-Meteo Geocoding API

export interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string; // State/Region
}

interface GeocodingResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
  population?: number;
}

interface GeocodingResponse {
  results?: GeocodingResult[];
}

/**
 * Search for a location by city name
 * @param cityName - Name of the city to search for
 * @returns Location data with coordinates
 */
export const fetchLocationByCity = async (
  cityName: string
): Promise<LocationData> => {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    cityName
  )}&count=1&language=en&format=json`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Geocoding API error: ${response.status}`);
    }

    const data: GeocodingResponse = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error('Location not found');
    }

    const result = data.results[0];

    return {
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      country: result.country,
      admin1: result.admin1,
    };
  } catch (error) {
    console.error('Error fetching location:', error);
    throw new Error('Failed to find location');
  }
};

/**
 * Reverse geocoding - get city name from coordinates
 * @param latitude - Latitude coordinate
 * @param longitude - Longitude coordinate
 * @returns Location name
 */
export const fetchLocationByCoordinates = async (
  latitude: number,
  longitude: number
): Promise<string> => {
  // For reverse geocoding, we'll use a simple approach
  // Open-Meteo doesn't have reverse geocoding, so we'll search nearby
  const url = `https://geocoding-api.open-meteo.com/v1/search?latitude=${latitude}&longitude=${longitude}&count=1&language=en&format=json`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      // Fallback to coordinate display
      return `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
    }

    const data: GeocodingResponse = await response.json();

    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      return result.admin1 ? `${result.name}, ${result.admin1}` : result.name;
    }

    return `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    return `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`;
  }
};
