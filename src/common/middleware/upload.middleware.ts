import multer from "multer";
import { AppError } from "../utils/app-error";
import { HttpStatus } from "../enums/http-status.enum";

const storage = multer.memoryStorage();

const fileFilter = (req: any, file: Express.Multer.File, cb: any) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new AppError(
        HttpStatus.BAD_REQUEST,
        "Invalid file type. Only JPG, PNG, WEBP, and GIF are allowed.",
      ),
      false,
    );
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});
