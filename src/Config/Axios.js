
import axios from "axios";

const Api = axios.create({
  baseURL: "https://api.currentsapi.services/v1",
  timeout: 30000,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_CURRENTS_API_KEY}`,
  },
});

export default Api;
