require('dotenv').config();
const { auth } = require("express-oauth2-jwt-bearer");

const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
});

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Routes - COMMENT OUT THIS LINE FOR NOW:
// app.use("/api", checkJwt);  // ← Add // in front of this line

app.use("/api/classes", require("./routes/classes"));
app.use("/api/order", require("./routes/order"));
app.use("/api/users", require("./routes/users"));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is running on Port ${PORT}`);
});