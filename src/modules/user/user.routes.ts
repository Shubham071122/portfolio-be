import { Router } from "express";
import { UserController } from "./user.controller";
import { validate } from "../../common/middleware/validate.middleware";
import { loginSchema, registerSchema, contactFormSchema } from "./user.validation";

const router = Router();

router.post("/login", validate(loginSchema), UserController.login);
router.post("/register", validate(registerSchema), UserController.register);
router.post("/contact", validate(contactFormSchema), UserController.contact);

export default router;
