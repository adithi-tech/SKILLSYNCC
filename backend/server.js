const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Test route
app.get("/", (req, res) => {
  res.send("SkillSync Backend Running 🚀");
});

// Analyze skills route (FIXED)
app.post("/analyze", (req, res) => {
  const { userSkills } = req.body;

  // Job skills (demo – backend logic)
  const jobSkills = [
    "Programming",
    "OOPS",
    "Algorithms",
    "Git",
    "REST APIs",
    "Databases",
    "Debugging",
    "Unit testing"
  ];

  const missingSkills = jobSkills.filter(
    skill => !userSkills.includes(skill)
  );

  res.json({
    success: true,
    missingSkills,
    message: "Skill gap analyzed successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});