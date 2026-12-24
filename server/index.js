const express = require("express");
const path = require("path");
const { matchPercent } = require("./matching");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

const rooms = [
  { id: 1, city: "Haifa", price: 1800 },
  { id: 2, city: "Tel Aviv", price: 3200 },
  { id: 3, city: "Jerusalem", price: 2500 },
  { id: 4, city: "Beer Sheva", price: 1500 },
];

app.get("/rooms", (req, res) => res.json(rooms));

const roommates = [
  { name: "Noa", clean: 5, sleep: "early", smoking: false },
  { name: "Dani", clean: 5, sleep: "late", smoking: false },
];

// Temporary: a fixed user, until there is a real login.
const me = { clean: 5, sleep: "early", smoking: false };

app.get("/roommates", (req, res) => {
  const matches = roommates.map((mate) => {
    return { name: mate.name, match: matchPercent(me, mate) };
  });
  res.json(matches);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("Server is running on port " + PORT));
