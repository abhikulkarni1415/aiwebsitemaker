import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import jwt from "jsonwebtoken";
import { generateWebsite, refineWebsite } from "./aiGenerator.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 4000);
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4.1-mini";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
const ADMIN_LOGIN_ID = String(process.env.ADMIN_LOGIN_ID || "admin").trim();
const ADMIN_LOGIN_PASSWORD = String(process.env.ADMIN_LOGIN_PASSWORD || "Admin@12345");
const ADMIN_EMAIL = String(process.env.ADMIN_EMAIL || "admin@aiwebsitemaker.com").trim().toLowerCase();
const ADMIN_JWT_SECRET = process.env.ADMIN_JWT_SECRET || "dev-admin-secret-change-me";

app.use(helmet());
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(express.json({ limit: "2mb" }));

function signAdminToken() {
  return jwt.sign(
    {
      role: "admin",
      loginId: ADMIN_LOGIN_ID,
      email: ADMIN_EMAIL,
    },
    ADMIN_JWT_SECRET,
    { expiresIn: "12h" },
  );
}

function requireAdmin(req, res, next) {
  const auth = String(req.headers.authorization || "");
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";

  if (!token) {
    return res.status(401).json({ message: "Missing admin token." });
  }

  try {
    const decoded = jwt.verify(token, ADMIN_JWT_SECRET);
    if (decoded?.role !== "admin") {
      return res.status(403).json({ message: "Forbidden." });
    }
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired admin token." });
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "aiwebsitemaker-backend" });
});

app.post("/api/admin/login", (req, res) => {
  const { loginId, password } = req.body || {};

  if (String(loginId || "").trim() !== ADMIN_LOGIN_ID) {
    return res.status(401).json({ message: "Invalid admin ID." });
  }

  if (String(password || "") !== ADMIN_LOGIN_PASSWORD) {
    return res.status(401).json({ message: "Invalid admin password." });
  }

  const token = signAdminToken();
  return res.json({
    token,
    admin: {
      loginId: ADMIN_LOGIN_ID,
      email: ADMIN_EMAIL,
    },
  });
});

app.get("/api/admin/me", requireAdmin, (req, res) => {
  res.json({
    admin: {
      loginId: req.admin.loginId,
      email: req.admin.email,
      role: "admin",
    },
  });
});

app.post("/api/ai/generate", async (req, res) => {
  if (!OPENAI_API_KEY) {
    return res.status(500).json({ message: "Server misconfigured: OPENAI_API_KEY is missing." });
  }

  try {
    const generated = await generateWebsite({
      apiKey: OPENAI_API_KEY,
      model: OPENAI_MODEL,
      temperature: 0.7,
      payload: req.body,
    });
    return res.json(generated);
  } catch (error) {
    return res.status(500).json({ message: error?.message || "Failed to generate website." });
  }
});

app.post("/api/ai/refine", async (req, res) => {
  if (!OPENAI_API_KEY) {
    return res.status(500).json({ message: "Server misconfigured: OPENAI_API_KEY is missing." });
  }

  try {
    const refined = await refineWebsite({
      apiKey: OPENAI_API_KEY,
      model: OPENAI_MODEL,
      temperature: 0.7,
      payload: req.body,
    });
    return res.json(refined);
  } catch (error) {
    return res.status(500).json({ message: error?.message || "Failed to refine website." });
  }
});

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});
