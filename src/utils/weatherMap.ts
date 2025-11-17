// Weather code mappings for Open-Meteo API
// https://open-meteo.com/en/docs

export type WeatherCondition =
  | 'clear'
  | 'partly_cloudy'
  | 'fog'
  | 'rain'
  | 'snow'
  | 'thunder'
  | 'severe_thunder';

export interface WeatherMapping {
  condition: WeatherCondition;
  label: string;
  color: string;
  audioLoop: string;
}

// Weather code to condition mapping
export const weatherCodeMap: Record<number, WeatherCondition> = {
  // Clear sky
  0: 'clear',

  // Partly cloudy
  1: 'partly_cloudy',
  2: 'partly_cloudy',
  3: 'partly_cloudy',

  // Fog
  45: 'fog',
  48: 'fog',

  // Drizzle and Rain
  51: 'rain',
  53: 'rain',
  55: 'rain',
  56: 'rain',
  57: 'rain',
  61: 'rain',
  63: 'rain',
  65: 'rain',
  66: 'rain',
  67: 'rain',
  80: 'rain',
  81: 'rain',
  82: 'rain',

  // Snow
  71: 'snow',
  73: 'snow',
  75: 'snow',
  77: 'snow',
  85: 'snow',
  86: 'snow',

  // Thunderstorm
  95: 'thunder',

  // Severe thunderstorm
  96: 'severe_thunder',
  99: 'severe_thunder',
};

// Condition details
export const conditionDetails: Record<WeatherCondition, WeatherMapping> = {
  clear: {
    condition: 'clear',
    label: 'Clear Sky',
    color: '#00E5FF',
    audioLoop: 'clear',
  },
  partly_cloudy: {
    condition: 'partly_cloudy',
    label: 'Partly Cloudy',
    color: '#8B5CF6',
    audioLoop: 'wind',
  },
  fog: {
    condition: 'fog',
    label: 'Foggy',
    color: '#94A3B8',
    audioLoop: 'wind',
  },
  rain: {
    condition: 'rain',
    label: 'Rainy',
    color: '#3B82F6',
    audioLoop: 'rain',
  },
  snow: {
    condition: 'snow',
    label: 'Snowy',
    color: '#E0F2FE',
    audioLoop: 'wind',
  },
  thunder: {
    condition: 'thunder',
    label: 'Thunderstorm',
    color: '#EC4899',
    audioLoop: 'thunder',
  },
  severe_thunder: {
    condition: 'severe_thunder',
    label: 'Severe Storm',
    color: '#DC2626',
    audioLoop: 'thunder',
  },
};

// Get weather condition from code
export const getWeatherCondition = (code: number): WeatherCondition => {
  return weatherCodeMap[code] || 'clear';
};

// Get condition details from code
export const getConditionDetails = (code: number): WeatherMapping => {
  const condition = getWeatherCondition(code);
  return conditionDetails[condition];
};

// Get weather code description
export const getWeatherDescription = (code: number): string => {
  const details = getConditionDetails(code);
  return details.label;
};
