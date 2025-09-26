const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const signupRoutes = require("./routes/signup"); // <-- add this

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Use routes
app.use("/api", signupRoutes);

app.use(cors());
app.use(express.json());

// ✅ Import and use routes
const authRoutes = require("./routes/auth");
app.use("/api", authRoutes);

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});







