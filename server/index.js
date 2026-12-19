const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

const rooms = [
  { id: 1, city: "Haifa", price: 1800 },
  { id: 2, city: "Tel Aviv", price: 3200 },
  { id: 3, city: "Jerusalem", price: 2500 },
  { id: 4, city: "Beer Sheva", price: 1500 },
];

app.get("/rooms", (req, res) => res.json(rooms));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log("Server is running on port " + PORT));
