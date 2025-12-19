import { Router } from "express";
import multer from "multer";
import { supabase } from "../supabase.js";
import { auth } from "../auth.js";

const router = Router();
const upload = multer();

/**
 * POST image upload (admin)
 */
router.post("/image", auth, upload.single("file"), async (req, res) => {
  const file = req.file;

  const filePath = `images/${Date.now()}-${file.originalname}`;

  const { error } = await supabase.storage
    .from("media")
    .upload(filePath, file.buffer, {
      contentType: file.mimetype
    });

  if (error) return res.status(500).json(error);

  const { data } = supabase.storage
    .from("media")
    .getPublicUrl(filePath);

  res.json({ url: data.publicUrl });
});



// GET /media/profile
router.get("/profile", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("media")
      .select("url")
      .eq("type", "profile") // you can tag profile image
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) return res.status(500).json(error);
    res.json(data[0] || {});
  } catch (err) {
    res.status(500).json(err);
  }
});



export default router;
