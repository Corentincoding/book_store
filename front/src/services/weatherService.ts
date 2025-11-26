import api from "./api";

export const weatherService = {

  async getForecastForLocation(location: string) {
    const response = await api.get(`/weather/current`,
      { params: { location } }
    )
    console.log("réponse", response.data);

    return response.data;
  },

  async searchLocation(location: string) {
    const response = await api.get(`/weather/search`, {
      params: { query: location }
    });
    return response.data;
  },

  async getForecastForCoords(lat: number, lon: number) {
  const response = await api.get("/weather/current", {
    params: { location: `${lat},${lon}` }
  });
  return response.data;
}
}
