const { auth } = require("express-oauth2-jwt-bearer");

const checkJwt = auth({
    audience: "https://prana-api",
    issuerBaseURL: "https://dev-1nk131mrmkwmg646.us.auth0.com/",
  });

const express = require("express");

const app = express();

const PORT = 3001;

app.use(express.json());
app.use("/api", checkJwt);
app.use("/api/classes", require("./routes/classes"));
app.use("/api/order", require("./routes/order"));

app.listen(PORT, ()=>{
    console.log(`Server is running on Port ${PORT}` );
});