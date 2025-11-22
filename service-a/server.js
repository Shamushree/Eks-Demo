const express = require("express");
const app = express();
const port = 8080;

// Provided via env in Kubernetes YAML
const serviceBUrl = process.env.SERVICE_B_URL || "http://service-b:8080";

app.get("/", async (req, res) => {
  try {
    const resp = await fetch(serviceBUrl);
    const data = await resp.json();

    res.json({
      service: "A",
      message: "Hello from Service-A",
      called: data
    });
  } catch (err) {
    console.error("Error calling Service-B:", err.message);
    res.status(500).json({ error: "Failed to call Service-B" });
  }
});

app.listen(port, () => {
  console.log(`Service-A listening on port ${port}`);
});

