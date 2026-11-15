import cors from "cors";
import express from "express";
import { pool } from "./config/db";
import authRoutes from "./routes/authRoutes";
import categoriaRoutes from "./routes/categoriaRoutes";
import materiasPrimasRoutes from "./routes/materiasPrimasRoutes";
import pedidosRoutes from "./routes/pedidosRoutes";
import produccionRoutes from "./routes/produccionRoutes";
import productoRoutes from "./routes/productoRoutes";
import recetasRoutes from "./routes/recetasRoutes";

const app = express();

const corsOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : true;

app.use(
  cors({
    origin: corsOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
app.use(express.json());

const api = express.Router();

api.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT NOW()");
    res.json({
      success: true,
      data: { status: "ok", db: "conectada" },
    });
  } catch (error) {
    console.error("Error en health check", error);
    res.status(503).json({
      success: false,
      data: { status: "error", db: "desconectada" },
      message: "No se pudo conectar a la base de datos",
    });
  }
});

api.use("/auth", authRoutes);
api.use("/categorias", categoriaRoutes);
api.use("/productos", productoRoutes);
api.use("/materias-primas", materiasPrimasRoutes);
api.use("/recetas", recetasRoutes);
api.use("/produccion", produccionRoutes);
api.use("/pedidos", pedidosRoutes);

app.use("/api/v1", api);

export default app;
