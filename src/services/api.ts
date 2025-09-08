import axios from "axios";

const BASE_URL = "https://test-hw-backend.onrender.com";

export const addUsers = async () => {
  const response = await axios.get(`${BASE_URL}/internTest`);
  return response.data.addUserResponse;
};

export const truncateUsers = async (): Promise<void> => {
  await axios.post(`${BASE_URL}/truncate`);
};

export const listUsers = async () => {
  const response = await axios.get(`${BASE_URL}/users/listUsers`);
  return response.data;
};
