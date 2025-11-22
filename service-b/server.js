const express = require("express");
const app = express();
const port = 8080;

// Provided via env in Kubernetes YAML
const serviceCUrl = process.env.SERVICE_C_URL || "http://service-c:8080";

app.get("/", async (req, res) => {
  try {
    const resp = await fetch(serviceCUrl);
    const data = await resp.json();

    res.json({
      service: "B",
      message: "Hello from Service-B",
      called: data
    });
  } catch (err) {
    console.error("Error calling Service-C:", err.message);
    res.status(500).json({ error: "Failed to call Service-C" });
  }
});

app.listen(port, () => {
  console.log(`Service-B listening on port ${port}`);
});

