import axios from "axios";

const API = "http://localhost:5000/api/match";

export const getSuggestedUsers = async () => {
  const token = localStorage.getItem("authToken");

  const response = await axios.get(
    `${API}/suggestions`,

    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};
