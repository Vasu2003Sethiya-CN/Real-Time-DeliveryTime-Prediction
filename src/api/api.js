import axios from "axios";

export const deliveryApi = axios.create({
  baseURL: "http://localhost:8080",
});

export const endUserApi = axios.create({
  baseURL: "http://localhost:8082",
});
