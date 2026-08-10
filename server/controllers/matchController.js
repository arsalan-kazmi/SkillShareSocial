const axios = require("axios");

const getSuggestedUsers = async (req, res) => {
  try {
    const userId = req.user.id;

    const response = await axios.post("http://127.0.0.1:8000/match-users", {
      userId,
    });

    return res.status(200).json(response.data.matches);
  } catch (error) {
    console.error("Smart Matching Error:", error.message);

    return res.status(500).json({
      error: "Failed to fetch suggested users.",
    });
  }
};

module.exports = {
  getSuggestedUsers,
};
