/**
 * Safely parses string to float, returning a fallback if invalid
 */
export const safeParseFloat = (value, fallback = 0) => {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }
  const parsed = parseFloat(value);
  return isNaN(parsed) ? fallback : parsed;
};

/**
 * Parses ThingSpeak response to a usable format.
 * Expects { feeds: [...] } and extracts field1 (DO) and field2 (Temp).
 */
export const parseThingSpeakData = (data) => {
  if (!data || !Array.isArray(data.feeds)) {
    return [];
  }
  
  return data.feeds.map(feed => ({
    created_at: feed.created_at,
    // Provide a time string for graphs
    time: new Date(feed.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    do: safeParseFloat(feed.field1, 0),
    temp: safeParseFloat(feed.field2, 0)
  }));
};
