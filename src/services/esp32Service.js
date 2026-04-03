import axios from 'axios';

// Placeholder IP - update this when deploying the ESP32
const ESP32_IP = '192.168.1.100'; 
const BASE_URL = `http://${ESP32_IP}`;

/**
 * Sends a command to the ESP32 to turn the relay ON or OFF.
 * Includes structured try-catch to avoid app crashes if device is offline.
 * 
 * @param {string} state - 'on' or 'off'
 */
export const toggleRelay = async (state) => {
  try {
    if (state !== 'on' && state !== 'off') {
      throw new Error("Invalid state. Must be 'on' or 'off'");
    }

    // Attempt the request. Timeout after 5s to avoid freezing UI
    const response = await axios.get(`${BASE_URL}/relay/${state}`, { timeout: 5000 });
    
    return {
      success: true,
      message: `Relay is now ${state}`
    };
  } catch (error) {
    console.error(`ESP32 command failed for state ${state}:`, error.message);
    
    // Check if it's a timeout or network error
    let errorMessage = "Failed to communicate with device.";
    if (error.code === 'ECONNABORTED') {
      errorMessage = "Connection timed out. Device might be offline.";
    } else if (error.message === 'Network Error') {
      errorMessage = "Network error. ESP32 may be blocking requests (CORS) or is unreachable.";
    }

    return {
      success: false,
      message: errorMessage
    };
  }
};
