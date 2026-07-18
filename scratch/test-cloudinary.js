const { v2: cloudinary } = require("cloudinary");
const fs = require("fs");
const path = require("path");

// Manually parse .env.local file
const envPath = path.join(__dirname, "../.env.local");
let env = {};
if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, "utf8");
  content.split("\n").forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const parts = trimmed.split("=");
      if (parts.length >= 2) {
        const key = parts[0].trim();
        const value = parts.slice(1).join("=").trim();
        env[key] = value;
      }
    }
  });
}

console.log("Cloud Name:", env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", env.CLOUDINARY_API_KEY ? "Loaded (length " + env.CLOUDINARY_API_KEY.length + ")" : "Missing");
console.log("API Secret:", env.CLOUDINARY_API_SECRET ? "Loaded (length " + env.CLOUDINARY_API_SECRET.length + ")" : "Missing");

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

// A tiny 1x1 transparent GIF base64
const dummyGif = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

console.log("Uploading test image to Cloudinary...");
cloudinary.uploader.upload(
  dummyGif,
  {
    folder: "thermovault_test",
    resource_type: "auto",
  },
  (error, result) => {
    if (error) {
      console.error("Upload failed!");
      console.error(error);
    } else {
      console.log("Upload succeeded!");
      console.log("URL:", result.secure_url);
    }
  }
);
