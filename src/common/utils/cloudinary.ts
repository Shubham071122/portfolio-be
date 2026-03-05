import cloudinary from "../../config/cloudinary";
import { AppError } from "./app-error";
import { HttpStatus } from "../../common/enums/http-status.enum";

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
}

export async function uploadToCloudinary(
  fileBuffer: Buffer,
  folder: string,
): Promise<CloudinaryUploadResult> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `portfolio/${folder}`,
        resource_type: "auto",
      },
      (error, result) => {
        if (error) {
          return reject(
            new AppError(
              HttpStatus.INTERNAL_SERVER_ERROR,
              `Cloudinary Upload Error: ${error.message}`,
            ),
          );
        }

        if (!result) {
          return reject(
            new AppError(
              HttpStatus.INTERNAL_SERVER_ERROR,
              "Cloudinary upload failed to return a result",
            ),
          );
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      },
    );

    uploadStream.end(fileBuffer);
  });
}

export async function deleteFromCloudinary(publicId: string): Promise<void> {
  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error: any) {
    throw new AppError(
      HttpStatus.INTERNAL_SERVER_ERROR,
      `Cloudinary Delete Error: ${error.message}`,
    );
  }
}
