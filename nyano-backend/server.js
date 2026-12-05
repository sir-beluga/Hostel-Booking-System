import express from "express";
import hostelRoutes from "./src/routes/hostelRoutes.js"
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js"

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("Nyano Hostel Booking API");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.use("/api/hostels", hostelRoutes);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try{
    await initDb();
    app.listen(PORT, ()=>{
      console.log(`Server started at ${PORT}`)
    });
  }catch(error){
    console.error("Could not start the server: ", error.message);
    process.exit();
  }
}
start()
