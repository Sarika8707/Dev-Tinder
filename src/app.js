const express = require("express");

const app = express();

app.use((req, res) => {
  res.send("Namste From the server");
});

app.listen(5000, () => {
  console.log("Server ia successfully listening");
});
