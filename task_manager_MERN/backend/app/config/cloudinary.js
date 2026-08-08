const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config(process.env.CLOUDINARY_URL);

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "rbac-tasks",
    allowed_formats: ["jpg", "png", "pdf"],
  },
});

module.exports = { cloudinary, storage };
