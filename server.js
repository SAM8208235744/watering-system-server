const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.use(express.json());

let devices = {}; // store device IPs

// ESP32 registers itself
app.post("/register", (req, res) => {
  const { id, ip } = req.body;
  devices[id] = ip;
  console.log("Registered:", id, ip);
  res.send("OK");
});

// Control command
app.post("/control", async (req, res) => {
  const { id, command } = req.body;

  const ip = devices[id];
  if (!ip) return res.status(404).send("Device not found");

  try {
    await fetch(`http://${ip}/${command.toLowerCase()}`);
    res.send("DONE");
  } catch (e) {
    res.status(500).send("FAILED");
  }
});

app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server started"));