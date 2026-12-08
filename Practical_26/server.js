
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/order-status", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const statuses = [
    "Order Placed",
    "Order Confirmed",
    "Out for Delivery",
    "Delivered"
  ];

  let i = 0;

  const interval = setInterval(() => {
    if (i < statuses.length) {
      res.write(`data: ${JSON.stringify({
        status: statuses[i]
      })}\n\n`);
      i++;
    } else {
      clearInterval(interval);
      res.end();
    }
  }, 2000);

  req.on("close", () => clearInterval(interval));
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
