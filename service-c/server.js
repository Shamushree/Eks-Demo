const express = require("express");
const app = express();
const port = 8080;

app.get("/", (req, res) => {
  res.json({
    service: "C",
    message: "Hello from Service-C"
  });
});

app.listen(port, () => {
  console.log(`Service-C listening on port ${port}`);
});

