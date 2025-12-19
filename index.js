import express from "express";
import cors from "cors";
import dotenv from "dotenv";


import authRoutes from "./src/routes/auth.js";
import skillsRoutes from "./src/routes/skills.js";
import projectsRoutes from "./src/routes/projects.js";
import contactRoutes from "./src/routes/contact.js";
import uploadRoutes from "./src/routes/upload.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/skills", skillsRoutes);
app.use("/projects", projectsRoutes);
app.use("/contact", contactRoutes);
app.use("/upload", uploadRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
