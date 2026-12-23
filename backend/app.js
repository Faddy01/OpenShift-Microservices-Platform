const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();
app.use(express.json());

// The secret comes from the environment, never from the code
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  console.error("JWT_SECRET is not set");
  process.exit(1);
}

app.get("/api", (req, res) => {
  res.json({ message: "Hello from Backend v1/v2!" });
});

app.post("/login", (req, res) => {
  const token = jwt.sign({ user: "admin" }, JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/secure", (req, res) => {
  const token = req.headers.authorization;
  try {
    jwt.verify(token, JWT_SECRET);
    res.json({ message: "Secure data" });
  } catch {
    res.status(401).send("Unauthorized");
  }
});

app.listen(3000, () => console.log("Backend running"));
