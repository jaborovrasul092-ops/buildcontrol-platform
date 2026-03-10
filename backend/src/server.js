require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { connectDb } = require("./config/db");
const { connectRedis } = require("./config/redis");
const { startTelegramBot } = require("./services/telegram.bot");

const workersRoutes = require("./routes/workers.routes");
const projectsRoutes = require("./routes/projects.routes");
const materialsRoutes = require("./routes/materials.routes");
const equipmentRoutes = require("./routes/equipment.routes");
const salaryRoutes = require("./routes/salary.routes");
const reportsRoutes = require("./routes/reports.routes");
const blogRoutes = require("./routes/blog.routes");
const Worker = require("./models/worker.model");

const app = express();
const port = Number(process.env.PORT) || 5000;
let dbConnected = false;
const memoryWorkers = [];

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "BuildControl API", dbConnected });
});

// Compatibility endpoints matching simple client examples.
app.get("/workers", async (_req, res, next) => {
  try {
    if (!dbConnected) {
      return res.json(memoryWorkers);
    }
    const workers = await Worker.find();
    res.json(workers);
  } catch (error) {
    next(error);
  }
});

app.post("/workers", async (req, res, next) => {
  try {
    if (!dbConnected) {
      const worker = {
        _id: String(Date.now()),
        name: req.body?.name || "",
        phone: req.body?.phone || "",
        position: req.body?.position || "",
        salary: Number(req.body?.salary || 0),
      };
      memoryWorkers.push(worker);
      return res.status(201).json(worker);
    }
    const worker = new Worker(req.body);
    await worker.save();
    res.status(201).json(worker);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
});

app.use((req, res, next) => {
  if (dbConnected) {
    return next();
  }

  if (req.path.startsWith("/api/") && req.path !== "/api/health") {
    return res.status(503).json({
      message: "Database is unavailable. Demo mode is active.",
    });
  }

  next();
});

app.use("/api/workers", workersRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/materials", materialsRoutes);
app.use("/api/equipment", equipmentRoutes);
app.use("/api/salary", salaryRoutes);
app.use("/api/reports", reportsRoutes);
app.use("/api/blog", blogRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

async function bootstrap() {
  dbConnected = await connectDb();
  connectRedis();
  if (dbConnected) {
    await startTelegramBot();
  } else {
    console.warn("Telegram bot skipped in demo mode because database is unavailable.");
  }

  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

bootstrap().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});
