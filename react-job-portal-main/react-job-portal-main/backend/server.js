import app from "./app.js";
import cloudinary from "cloudinary";

// cloudinary config relies on environment variables loaded in app.js
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, // CLOUDINARY_CLIENT_NAME
  api_key: process.env.CLOUDINARY_API_KEY,       // CLOUDINARY_CLIENT_API
  api_secret: process.env.CLOUDINARY_API_SECRET, // CLOUDINARY_CLIENT_SECRET
});

// default port if none provided
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}`);
});
