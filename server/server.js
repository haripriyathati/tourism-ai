const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
require("dotenv").config();

const chatRoutes = require("./routes/chatroutes");
const authRoutes = require("./routes/authroutes");

// ── Middleware ──
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());


const fs = require("fs");
const csv = require("csv-parser");

global.tourismData = [];
fs.createReadStream("tourism_data.csv")
  .pipe(csv())
  .on("data", (row) => {
    global.tourismData.push(row);
  })
  .on("end", () => {
    console.log("Tourism dataset loaded:", tourismData.length, "rows");
  });

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

app.use("/api", chatRoutes);
app.use("/api/auth", authRoutes); 

app.listen(5000, ()=>{
console.log("Server running on port 5000");
});