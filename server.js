// Minimal backend for Pi sign-in. Run: node server.js
const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static(__dirname)); // serves index.html and validation-key.txt

const PI = "https://api.minepi.com/v2";

// Verify the user's access token with Pi
app.post("/api/auth", async (req, res) => {
  const r = await fetch(`${PI}/me`, { headers: { Authorization: `Bearer ${req.body.accessToken}` } });
  if (!r.ok) return res.sendStatus(401);
  res.json(await r.json()); // { uid, username }
});

app.listen(process.env.PORT || 3000, () => console.log("Business Manager running"));
