import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import crypto from "crypto";

const ALLOWED_MIME_TYPES = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/jpg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

function getS3Config() {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3;
  const region = process.env.AWS_REGION || "ap-southeast-1";
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const bucket = process.env.NEON_STORAGE_BUCKET || "authgrow-products";

  if (!endpoint || !accessKeyId || !secretAccessKey) {
    return null;
  }

  const client = new S3Client({
    region,
    endpoint,
    forcePathStyle: true,
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

  return { client, endpoint: endpoint.replace(/\/+$/, ""), bucket };
}

export async function uploadProductImage(
  file: File,
  folder = "products"
): Promise<{ url: string; storageKey: string }> {
  const ext = ALLOWED_MIME_TYPES.get(file.type.toLowerCase());
  if (!ext) {
    throw new Error(
      "Unsupported image format. Please upload a JPG, PNG, or WebP image."
    );
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image size must be between 1 byte and 5 MB.");
  }

  const s3 = getS3Config();
  if (!s3) {
    throw new Error(
      "Object storage is not configured. Check AWS_ENDPOINT_URL_S3 and credentials."
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const uniqueId = crypto.randomUUID();
  const storageKey = `${folder}/${Date.now()}-${uniqueId}.${ext}`;

  await s3.client.send(
    new PutObjectCommand({
      Bucket: s3.bucket,
      Key: storageKey,
      Body: bytes,
      ContentType: file.type,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  const url = `${s3.endpoint}/${s3.bucket}/${storageKey}`;
  return { url, storageKey };
}

export async function deleteProductImageFromStorage(
  storageKey: string | null | undefined
): Promise<void> {
  if (!storageKey) return;
  const s3 = getS3Config();
  if (!s3) return;

  try {
    await s3.client.send(
      new DeleteObjectCommand({
        Bucket: s3.bucket,
        Key: storageKey,
      })
    );
  } catch (err) {
    console.error("Failed to remove image from Neon Object Storage:", err);
  }
}
