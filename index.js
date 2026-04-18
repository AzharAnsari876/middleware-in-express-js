import express from "express";
const app = express();
const PORT = 5000;

app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleDateString()}] ${req.method} ${req.url}`);
  next();
});

app.use("/admin", (req, res, next) => {
  console.log("Admin Section Accessed");
  next();
});

app.get("/", (req, res) => {
  res.send("Hello home!");
});

app.get("/about", (req, res) => {
  res.send("Hello About Page!");
});

app.get("/admin", (req, res) => {
  res.send("Hello Admin Page!");
});

app.listen(PORT, () => {
  console.log(`Server is running on: ${PORT}`);
});
