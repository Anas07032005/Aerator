import axios from 'axios';
import { parseThingSpeakData } from '../utils/parsers';

const API_URL = 'https://api.thingspeak.com/channels/3293952/feeds.json?api_key=QW6TJTO31YDH7H7S&results=20';

/**
 * Fetches recent feeds from ThingSpeak and parses the data.
 * Safe error handling enforced.
 */
export const fetchAeratorData = async () => {
  try {
    const response = await axios.get(API_URL);
    if (!response.data) {
      throw new Error("No data received");
    }
    return {
      success: true,
      data: parseThingSpeakData(response.data)
    };
  } catch (error) {
    console.error("Error fetching ThingSpeak data:", error);
    // Return empty array on failure avoiding crashes
    return {
      success: false,
      data: [],
      error: error.message || "Failed to fetch data"
    };
  }
};

/**
 * Fetches historical feeds from ThingSpeak based on the number of days specified.
 */
export const fetchHistoricalData = async (days = 3) => {
  try {
    const url = `https://api.thingspeak.com/channels/3293952/feeds.json?api_key=QW6TJTO31YDH7H7S&days=${days}`;
    const response = await axios.get(url);
    if (!response.data) {
      throw new Error("No data received");
    }
    return {
      success: true,
      data: parseThingSpeakData(response.data)
    };
  } catch (error) {
    console.error("Error fetching historical ThingSpeak data:", error);
    return {
      success: false,
      data: [],
      error: error.message || "Failed to fetch historical data"
    };
  }
};
