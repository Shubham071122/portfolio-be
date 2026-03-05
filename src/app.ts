import express, { Application, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { globalErrorHandler } from "./common/middleware/error.middleware";
import { requestLogger } from "./common/middleware/logger.middleware";
import { sendResponse } from "./common/utils/app-response";
import { HttpStatus } from "./common/enums/http-status.enum";
import projectRoutes from "./modules/project/project.routes";
import userRoutes from "./modules/user/user.routes";
import skillRoutes from "./modules/skill/skill.routes";
import workExperienceRoutes from "./modules/work-experience/work-experience.routes";
import blogRoutes from "./modules/blog/blog.routes";
import thoughtRoutes from "./modules/thought/thought.routes";
import heroRoutes from "./modules/hero/hero.routes";
import aboutRoutes from "./modules/about/about.routes";
import siteSettingsRoutes from "./modules/site-settings/site-settings.routes";
import mediaRoutes from "./modules/media/media.routes";

dotenv.config();

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);
app.get("/health", (req: Request, res: Response) => {
  sendResponse(res, HttpStatus.OK, "Server is healthy", {
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use("/api/v1/skills", skillRoutes);
app.use("/api/v1/work-experience", workExperienceRoutes);
app.use("/api/v1/blogs", blogRoutes);
app.use("/api/v1/thoughts", thoughtRoutes);
app.use("/api/v1/hero", heroRoutes);
app.use("/api/v1/about", aboutRoutes);
app.use("/api/v1/site-settings", siteSettingsRoutes);
app.use("/api/v1/media", mediaRoutes);

app.use((req: Request, res: Response) => {
  sendResponse(res, HttpStatus.NOT_FOUND, `Route ${req.originalUrl} not found`);
});

app.use(globalErrorHandler);

export default app;
